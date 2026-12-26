package top.rootu.lampa

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors
import java.util.concurrent.ConcurrentHashMap

/** Only known guide hosts. Neither channel stream IDs nor playlist URLs leave the device. */
internal class ChannelGuide(context: Context, private val deliver: (String) -> Unit) {
    private val cache = context.getSharedPreferences("channel-guide-v1", Context.MODE_PRIVATE)
    private val work = Executors.newSingleThreadExecutor()
    private val active = java.util.Collections.newSetFromMap(ConcurrentHashMap<String, Boolean>())
    private val nextTry = ConcurrentHashMap<String, Long>()
    private val regions = setOf("UK", "NL", "PT", "CZ", "TR", "ES")
    private val idPattern = Regex("[A-Za-z0-9._+()-]{1,96}")

    fun request(source: String, raw: String) {
        if (source != "ONE" && source !in regions || raw.length > 8192 || work.isShutdown) return
        val ids = raw.split('|').filter { idPattern.matches(it) }.take(100).toSortedSet()
        if (ids.isEmpty() || !active.add(source)) return
        work.execute {
            try {
                android.os.Process.setThreadPriority(android.os.Process.THREAD_PRIORITY_BACKGROUND)
                val now = System.currentTimeMillis()
                val saved = cache.getString(source, null)?.let { JSONObject(it) }
                val key = ids.joinToString("|")
                val same = saved?.optString("channels") == key
                if (same) {
                    deliver(saved.toString())
                    if (now - saved!!.optLong("updated") in 0L until 24L * 3600000) return@execute
                }
                if ((nextTry[source] ?: 0L) > now) return@execute
                nextTry[source] = now + 30 * 60000L
                val rows = JSONObject()
                val address = if (source == "ONE") "http://epg.one/epg2.xml.gz"
                    else "https://epgshare01.online/epgshare01/epg_ripper_${source}1.xml.gz"
                val conn = open(address)
                try {
                    conn.inputStream.buffered(65536).use { stream ->
                        XmltvListings.read(stream, ids, now) { id, start, stop, title ->
                            val events = rows.optJSONArray(id) ?: JSONArray().also { rows.put(id, it) }
                            if (events.length() < 320) events.put(JSONArray().put(start).put(stop).put(title))
                        }
                    }
                } finally {
                    conn.disconnect()
                }
                if (rows.length() == 0) return@execute
                val data = JSONObject().put("source", source).put("updated", now)
                    .put("channels", key).put("rows", rows).toString()
                cache.edit().putString(source, data).apply()
                deliver(data)
            } catch (_: Exception) {
                // A failed refresh must not erase the previous listings or interrupt playback.
            } finally {
                active.remove(source)
            }
        }
    }

    private fun open(address: String): HttpURLConnection {
        var url = URL(address)
        repeat(4) {
            require(url.host == "epg.one" || url.host.endsWith(".epg.one") ||
                url.host == "epgshare01.online" && url.protocol == "https")
            require(url.port == -1 && url.userInfo == null && url.protocol in listOf("https", "http"))
            val c = url.openConnection() as HttpURLConnection
            c.instanceFollowRedirects = false
            c.connectTimeout = 12000
            c.readTimeout = 25000
            c.setRequestProperty("Accept-Encoding", "identity")
            try {
                if (c.responseCode == 200) return c
                require(c.responseCode in 300..399)
                url = URL(url, c.getHeaderField("Location"))
            } catch (e: Exception) {
                c.disconnect()
                throw e
            }
            c.disconnect()
        }
        error("Too many redirects")
    }

    fun close() { work.shutdownNow() }
}
