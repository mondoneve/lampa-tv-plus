package top.rootu.lampa

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import okhttp3.OkHttpClient
import okhttp3.Request
import java.net.InetAddress
import java.net.Proxy
import java.util.concurrent.TimeUnit
import java.net.URL
import java.util.concurrent.Executors
import java.util.concurrent.ConcurrentHashMap

/** Public HTTPS guides and the legacy EPG.ONE feed. Neither channel stream IDs nor playlist URLs leave the device. */
internal class ChannelGuide(context: Context, private val deliver: (String) -> Unit) {
    private val cache = context.getSharedPreferences("channel-guide-v1", Context.MODE_PRIVATE)
    private val work = Executors.newSingleThreadExecutor()
    private val active = java.util.Collections.newSetFromMap(ConcurrentHashMap<String, Boolean>())
    private val nextTry = ConcurrentHashMap<String, Long>()
    private val regions = setOf("UK", "NL", "PT", "CZ", "TR", "ES")
    private val idPattern = Regex("[A-Za-z0-9._+()-]{1,96}")

    private val disk = Executors.newSingleThreadExecutor()
    private val builtins = regions.associateWith {
        "https://epgshare01.online/epgshare01/epg_ripper_${it}1.xml.gz"
    } + ("ONE" to "http://epg.one/epg2.xml.gz")

    private val client = OkHttpClient.Builder().proxy(Proxy.NO_PROXY)
        .followRedirects(false).followSslRedirects(false)
        .connectTimeout(12, TimeUnit.SECONDS).readTimeout(25, TimeUnit.SECONDS)
        .dns { host ->
            InetAddress.getAllByName(host).filter {
                !it.isAnyLocalAddress && !it.isLoopbackAddress && !it.isLinkLocalAddress &&
                    !it.isSiteLocalAddress && !it.isMulticastAddress &&
                    !(it.address.size == 16 && (it.address[0].toInt() and 254) == 252)
            }
        }.build()

    // Keep existing cache keys when a playlist explicitly names a built-in URL.
    private fun cacheKey(source: String) = builtins.entries.firstOrNull { it.value == source }?.key ?: source

    fun cached(source: String, raw: String) {
        if (source.length > 2048 || raw.length > 8192 || disk.isShutdown) return
        disk.execute {
            try {
                val data = cache.getString(cacheKey(source), null) ?: return@execute
                deliver(JSONObject(data).put("source", source).toString())
            } catch (_: Exception) { /* Network refresh can repair a damaged entry. */ }
        }
    }

    fun request(source: String, raw: String) {
        if (source.length > 2048 || raw.length > 8192 || work.isShutdown) return
        val address = builtins[source] ?: source
        val slot = cacheKey(source)
        val ids = raw.split('|').filter { idPattern.matches(it) }.take(100).toSortedSet()
        if (ids.isEmpty() || !active.add(slot)) return
        work.execute {
            try {
                android.os.Process.setThreadPriority(android.os.Process.THREAD_PRIORITY_BACKGROUND)
                val now = System.currentTimeMillis()
                val saved = cache.getString(slot, null)?.let { runCatching { JSONObject(it) }.getOrNull() }
                val key = ids.joinToString("|")
                if (saved != null && saved.optString("channels") == key &&
                    now - saved.optLong("updated") in 0L until 24L * 3600000) return@execute
                if ((nextTry[slot] ?: 0L) > now) return@execute
                nextTry[slot] = now + 30 * 60000L
                val rows = JSONObject()
                open(address).use { response ->
                    response.body()!!.byteStream().buffered(65536).use { stream ->
                        XmltvListings.read(stream, ids, now) { id, start, stop, title ->
                            val events = rows.optJSONArray(id) ?: JSONArray().also { rows.put(id, it) }
                            if (events.length() < 320) events.put(JSONArray().put(start).put(stop).put(title))
                        }
                    }

                }
                if (rows.length() == 0) return@execute
                val data = JSONObject().put("source", source).put("updated", now)
                    .put("channels", key).put("rows", rows).toString()
                cache.edit().putString(slot, data).apply()
                deliver(data)
            } catch (_: Exception) {
                // A failed refresh must not erase the previous listings or interrupt playback.
            } finally {
                active.remove(slot)
            }
        }
    }

    private fun open(address: String): okhttp3.Response {
        var url = URL(address)
        repeat(4) {
            require(url.protocol == "https" || url.protocol == "http" &&
                (url.host == "epg.one" || url.host.endsWith(".epg.one")))
            require(url.port in listOf(-1, url.defaultPort) && url.userInfo == null &&
                url.host.matches(Regex("[a-zA-Z0-9.-]+[.][a-zA-Z]{2,}")))
            val request = Request.Builder().url(url).header("Accept-Encoding", "identity").build()
            require(request.url().host() == url.host.lowercase())
            val response = client.newCall(request).execute()
            if (response.code() == 200) return response
            response.use {
                require(it.code() in 300..399)
                url = URL(url, requireNotNull(it.header("Location")))
            }
        }
        error("Too many redirects")
    }

    fun close() {
        disk.shutdownNow()
        work.shutdownNow()
        client.dispatcher().cancelAll()
    }
}
