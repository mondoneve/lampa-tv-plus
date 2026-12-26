package top.rootu.lampa

import android.graphics.Color
import android.net.Uri
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.widget.FrameLayout
import android.widget.TextView
import androidx.lifecycle.Lifecycle
import androidx.media3.common.MediaItem
import androidx.media3.common.MimeTypes
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.ui.PlayerView
import org.videolan.libvlc.LibVLC
import org.videolan.libvlc.Media
import org.videolan.libvlc.MediaPlayer
import org.videolan.libvlc.util.VLCVideoLayout
import kotlin.math.abs
import kotlin.math.roundToInt

/** A separate video layer above the WebView. The page retains D-pad focus. */
class TvPlayback(private val activity: MainActivity) {
    companion object {
        fun accepts(url: String?): Boolean {
            val uri = Uri.parse(url ?: return false)
            return uri.scheme in listOf("https", "http") && uri.host in listOf("lampa.mx", "www.lampa.mx")
        }
    }

    private val web get() = activity.findViewById<WebView>(R.id.webView)
    private var layer: FrameLayout? = null
    private var label: TextView? = null
    private var exo: ExoPlayer? = null
    private var library: LibVLC? = null
    private var vlc: MediaPlayer? = null
    private var generation = 0
    private var savedMode: Int? = null
    private var dialog: android.app.AlertDialog? = null

    private val guide = ChannelGuide(activity.applicationContext) { json ->
        activity.runOnUiThread {
            if (!activity.isDestroyed && accepts(web?.url)) {
                val arg = org.json.JSONObject.quote(json)
                web?.evaluateJavascript("window.tvGuide && window.tvGuide(JSON.parse($arg))", null)
            }
        }
    }

    @JavascriptInterface
    fun cachedListings(source: String, channelIds: String) = ui { guide.cached(source, channelIds) }

    @JavascriptInterface
    fun listings(source: String, channelIds: String) = ui { guide.request(source, channelIds) }

    private val lowRam = activity.getSystemService(android.app.ActivityManager::class.java)?.isLowRamDevice == true

    @JavascriptInterface
    fun lowMemory(): Boolean = lowRam

    // Check every output mode, including those above the current UI resolution.
    @JavascriptInterface
    fun belowFullHd(): Boolean = runCatching {
        val modes = activity.windowManager.defaultDisplay.supportedModes
        modes.isNotEmpty() && modes.all { it.physicalWidth > 0 && it.physicalHeight > 0 } &&
            modes.none { maxOf(it.physicalWidth, it.physicalHeight) >= 1920 &&
                minOf(it.physicalWidth, it.physicalHeight) >= 1080 }
    }.getOrDefault(false)

    private val cacheRange = 1..60000

    @JavascriptInterface
    fun settings(first: Boolean, current: String, hz: Int, preview: Int, cache: Int, listingsEnabled: Boolean,
                 stall: Int, directStart: Int, aceStart: Int) = ui {
        if (dialog?.isShowing == true) return@ui
        fun result(command: String, value: String = "") {
            val arg = org.json.JSONObject.quote(value)
            web?.evaluateJavascript("window.tvOption && window.tvOption('$command',$arg)", null)
        }
        fun number(command: String, title: String, value: Int, range: IntRange, note: String) {
            val field = android.widget.EditText(activity).apply {
                setSingleLine()
                inputType = android.text.InputType.TYPE_CLASS_NUMBER
                setText(value.toString())
                setSelectAllOnFocus(true)
                imeOptions = android.view.inputmethod.EditorInfo.IME_ACTION_DONE
            }
            val prompt = android.app.AlertDialog.Builder(activity)
                .setTitle(title).setMessage(note).setView(field)
                .setPositiveButton("Сохранить", null)
                .setNegativeButton("Отмена", null).show()
            dialog = prompt
            val save = prompt.getButton(android.app.AlertDialog.BUTTON_POSITIVE)
            save.setOnClickListener {
                val n = field.text.toString().toIntOrNull()
                when {
                    n == null || n !in range -> field.error = "Введите целое число от ${range.first} до ${range.last}"
                    command == "refresh" && n != 0 && modeFor(n) == null ->
                        field.error = "Этот режим недоступен. $note"
                    else -> {
                        prompt.dismiss()
                        result(command, n.toString())
                    }
                }
            }
            field.setOnEditorActionListener { _, action, _ ->
                if (action == android.view.inputmethod.EditorInfo.IME_ACTION_DONE) save.performClick() else false
            }
            field.requestFocus()
            field.selectAll()
            prompt.window?.setSoftInputMode(android.view.WindowManager.LayoutParams.SOFT_INPUT_STATE_ALWAYS_VISIBLE)
        }
        fun playlist() {
            val field = android.widget.EditText(activity).apply {
                hint = "https://…/playlist.m3u"
                setSingleLine()
                inputType = android.text.InputType.TYPE_CLASS_TEXT or android.text.InputType.TYPE_TEXT_VARIATION_URI
            }
            val prompt = android.app.AlertDialog.Builder(activity)
                .setTitle("Адрес плейлиста M3U (HTTPS)")
                .setView(field)
                .setPositiveButton("Загрузить", null)
                .setNegativeButton("Отмена", null).show()
            dialog = prompt
            prompt.getButton(-1).setOnClickListener {
                val url = field.text.toString().trim()
                val uri = Uri.parse(url)
                if (uri.scheme != "https" || uri.host.isNullOrBlank() || uri.userInfo != null) {
                    field.error = "Нужна ссылка HTTPS"
                } else {
                    prompt.dismiss()
                    result("playlist", url)
                }
            }
        }
        if (first) playlist() else {
            val names = arrayOf("libVLC · встроенный", "ExoPlayer · встроенный", "WebView (HLS)", "Авто · по формату")
            val engines = arrayOf("vlc", "exo", "web", "auto")
            val display = activity.window.windowManager.defaultDisplay
            val rate = display.mode.refreshRate.roundToInt()
            val frequency = when {
                current == "web" -> "Частота · управляет WebView"
                hz > 0 && modeFor(hz) == null -> "$hz Гц недоступны · системная частота"
                hz > 0 -> "На весь экран · запрос $hz Гц"
                else -> "На весь экран · системная частота"
            }
            val choices = names.mapIndexed { i, text ->
                if (current == engines[i]) "✓  $text" else text
            } + listOf(
                "Предпросмотр · " + if (preview > 0) "$preview мс" else "выкл · запуск по OK",
                frequency,
                "Сетевой буфер libVLC · $cache мс",
                "Переход на резерв · " + if (stall == 0) "выкл" else "после $stall с буферизации",
                "Запуск прямого потока · $directStart с",
                "Запуск AceServe · $aceStart с",
                "Диагностика", "Открыть в отдельном приложении", "Сменить плейлист",
                "Телепрограмма · " + if (listingsEnabled) "вкл" else "выкл",
                "Получить с сервера", "Сбросить настройки плеера"
            )
            dialog = android.app.AlertDialog.Builder(activity)
                .setTitle("Телеканалы · экран сейчас $rate Гц")
                .setItems(choices.toTypedArray()) { _, i ->
                    when (i) {
                        in 0..3 -> result("engine", engines[i])
                        4 -> number("preview", "Задержка предпросмотра, мс", preview, 0..60000,
                            "1–60000 мс. 0 — запуск только по OK.")
                        5 -> if (current != "web") {
                            val rates = screenModes().map { it.refreshRate.roundToInt() }.distinct().sorted()
                            number("refresh", "Частота на весь экран, Гц", hz, 0..1000,
                                "0 — системная. Доступные частоты в Гц — ${rates.joinToString()}.")
                        }
                        6 -> number("cache", "Сетевой буфер libVLC, мс", cache, cacheRange,
                            "1–60000 мс. По умолчанию 900 мс.")
                        7 -> number("stall", "Переход на резерв, с", stall, 0..3600,
                            "1–3600 с непрерывной буферизации. При ошибке переход сразу. 0 отключает все автоматические переходы.")
                        8 -> number("directStart", "Запуск прямого потока, с", directStart, 1..3600,
                            "Ожидание первого кадра от 1 до 3600 с. По умолчанию 15 с.")
                        9 -> number("aceStart", "Запуск AceServe, с", aceStart, 1..3600,
                            "Ожидание первого кадра от 1 до 3600 с. По умолчанию 35 с.")
                        10 -> diagnostics(current)
                        11 -> result("external")
                        12 -> playlist()
                        13 -> result("guide")
                        14 -> result("receiveSettings")
                        15 -> result("reset")
                    }
                }.show()
        }
    }

    private var decoder: String? = null
    private var buffering: Int? = null
    private var cacheMs = 900

    private fun diagnostics(engine: String) {
        val report = android.app.AlertDialog.Builder(activity)
            .setTitle("Диагностика эфира")
            .setMessage("Получаем данные…")
            .setPositiveButton("Закрыть", null).show()
        dialog = report
        val root = report.window?.decorView ?: return
        val tick = object : Runnable {
            override fun run() {
                if (!report.isShowing || dialog !== report) return
                val rate = activity.window.windowManager.defaultDisplay.refreshRate
                fun show(body: String) {
                    if (report.isShowing) report.setMessage("Экран · %.2f Гц\n%s".format(rate, body))
                }
                if (engine == "web" && exo == null && vlc == null) {
                    web?.evaluateJavascript("window.tvWebReport && window.tvWebReport()") { json ->
                        show(runCatching { org.json.JSONArray("[$json]").getString(0) }
                            .getOrDefault("Нет данных"))
                    }
                } else {
                    show(runCatching { nativeReport() }.getOrDefault("Нет данных"))
                }
                root.postDelayed(this, 1000)
            }
        }
        report.setOnDismissListener { root.removeCallbacks(tick) }
        tick.run()
    }

    private fun nativeReport(): String {
        fun picture(w: Int?, h: Int?, fps: Float?): String {
            val size = if (w != null && h != null && w > 0 && h > 0) "$w × $h" else "Загрузка…"
            val rate = if (fps != null && fps > 0) "%.2f кадр/с".format(fps) else "нет данных о частоте"
            return "$size · $rate"
        }
        exo?.let { player ->
            val video = player.videoFormat
            val counters = player.videoDecoderCounters
            counters?.ensureUpdated()
            return listOf("ExoPlayer · ${video?.sampleMimeType ?: "—"}",
                picture(video?.width, video?.height, video?.frameRate),
                "Декодер · ${decoder ?: "нет данных"}",
                "Пропущено кадров · ${counters?.droppedBufferCount ?: "—"}",
                "Запас видео · %.1f с".format(player.totalBufferedDuration / 1000.0)
            ).joinToString("\n")
        }
        vlc?.let { player ->
            val video = player.currentVideoTrack
            val fps = video?.takeIf { it.frameRateDen > 0 }?.let {
                it.frameRateNum.toFloat() / it.frameRateDen
            }
            val media = player.media
            val stats = try { media?.stats } finally { media?.release() }
            val progress = buffering?.let { "$it%" } ?: "—"
            return listOf("libVLC · ${video?.codec ?: "—"}",
                picture(video?.width, video?.height, fps),
                "Декодер · имя недоступно в libVLC",
                "Потеряно кадров · ${stats?.lostPictures ?: "—"}",
                "Буферизация · $progress · настройка $cacheMs мс"
            ).joinToString("\n")
        }
        return "Нет активного видео. Откройте канал кнопкой OK."
    }

    fun dismiss() {
        guide.close()
        dialog?.dismiss()
        dialog = null
        stop()
    }

    private fun ui(action: () -> Unit) = activity.runOnUiThread {
        if (activity.lifecycle.currentState.isAtLeast(Lifecycle.State.RESUMED) &&
            accepts(web?.url)) action()
    }

    private data class Stream(val uri: Uri, val mime: String?, val headers: Map<String, String>)

    private fun parseStream(raw: String): Stream {
        require(raw.length <= 16000)
        val spec = if (raw.matches(Regex("[a-fA-F0-9]{40}"))) {
            org.json.JSONObject().put("url", "http://127.0.0.1:6878/ace/getstream?id=$raw")
        } else org.json.JSONObject(raw)
        val url = spec.getString("url")
        require(url.length <= 4096 && url.none { it <= ' ' || it == '\\' })
        val uri = Uri.parse(url)
        val host = requireNotNull(uri.host)
        require(host.isNotBlank() && uri.userInfo == null && uri.scheme in setOf("https", "http", "rtsp"))
        val ace = url.matches(Regex("""http://127\.0\.0\.1:6878/ace/getstream\?(id|infohash)=[a-fA-F0-9]{40}(&pid=\d{1,10})?"""))
        require(ace || (!host.startsWith("127.") && host.lowercase() !in setOf("localhost","0.0.0.0","::1","[::1]")))
        val mime = when {
            ace || spec.optString("kind") == "TS" -> MimeTypes.VIDEO_MP2T
            uri.scheme == "rtsp" -> MimeTypes.APPLICATION_RTSP
            spec.optString("kind") == "DASH" -> MimeTypes.APPLICATION_MPD
            spec.optString("kind") == "HLS" -> MimeTypes.APPLICATION_M3U8
            else -> null
        }
        val headers = mutableMapOf<String, String>()
        if (!ace && uri.scheme != "rtsp") {
            for ((key, name) in mapOf("ua" to "User-Agent", "ref" to "Referer")) {
                val value = spec.optString(key)
                if (value.isEmpty()) continue
                require(value.length <= 512 && value.all { it in ' '..'~' })
                if (key == "ref") require(value.startsWith("https://") || value.startsWith("http://"))
                headers[name] = value
            }
        }
        return Stream(uri, mime, headers)
    }

    @JavascriptInterface
    fun play(id: String, engine: String, ticket: Int, cache: Int) {
        if (engine !in listOf("vlc", "exo")) return
        ui {
            releaseVideo()
            val current = generation
            fun notify(state: String) = activity.runOnUiThread {
                if (current == generation) {
                    web?.evaluateJavascript("window.tvStatus && window.tvStatus($ticket,'$state')", null)
                }
            }
            try {
                val box = FrameLayout(activity).apply {
                    setBackgroundColor(Color.BLACK)
                    keepScreenOn = true
                    descendantFocusability = ViewGroup.FOCUS_BLOCK_DESCENDANTS
                    isFocusable = false
                }
                layer = box
                activity.findViewById<FrameLayout>(android.R.id.content)
                    .addView(box, FrameLayout.LayoutParams(1, 1))
                val (uri, mime, headers) = parseStream(id)
                if (engine == "exo") {
                    val surface = PlayerView(activity).apply { useController = false }
                    box.addView(surface)
                    val http = androidx.media3.datasource.DefaultHttpDataSource.Factory()
                        .setDefaultRequestProperties(headers)
                    val sources = androidx.media3.exoplayer.source.DefaultMediaSourceFactory(http)
                    val player = ExoPlayer.Builder(activity).setMediaSourceFactory(sources).build()
                    exo = player
                    player.addAnalyticsListener(object : androidx.media3.exoplayer.analytics.AnalyticsListener {
                        override fun onVideoDecoderInitialized(
                            eventTime: androidx.media3.exoplayer.analytics.AnalyticsListener.EventTime,
                            decoderName: String, initializedTimestampMs: Long, initializationDurationMs: Long
                        ) {
                            if (generation == current) decoder = decoderName
                        }
                    })
                    surface.player = player
                    player.volume = 0f
                    player.addListener(object : Player.Listener {
                        private var rendered = false
                        override fun onRenderedFirstFrame() {
                            rendered = true
                            notify("live")
                        }
                        override fun onPlayerError(error: PlaybackException) = notify("failed")
                        override fun onPlaybackStateChanged(state: Int) {
                            when (state) {
                                Player.STATE_ENDED -> notify("failed")
                                Player.STATE_BUFFERING -> if (rendered) notify("buffering")
                                Player.STATE_READY -> if (rendered) notify("live")
                            }
                        }
                    })
                    player.setMediaItem(MediaItem.Builder().setUri(uri)
                        .setMimeType(mime).build())
                    player.prepare()
                    player.play()
                } else {
                    val surface = VLCVideoLayout(activity)
                    box.addView(surface)
                    val ms = cache.takeIf { it in cacheRange } ?: 900
                    cacheMs = ms
                    val lib = LibVLC(activity.applicationContext, arrayListOf("--network-caching=$ms"))
                    library = lib
                    val player = MediaPlayer(lib)
                    vlc = player
                    player.attachViews(surface, null, false, false)
                    var hasVideo = false
                    player.setEventListener { event ->
                        when (event.type) {
                            MediaPlayer.Event.Buffering -> if (generation == current) {
                                val wasFull = buffering == 100
                                buffering = event.buffering.toInt().coerceIn(0, 100)
                                if (hasVideo && wasFull != (buffering == 100))
                                    notify(if (buffering == 100) "live" else "buffering")
                            }
                            MediaPlayer.Event.Vout -> if (event.voutCount > 0) {
                                hasVideo = true
                                notify("live")
                            }
                            MediaPlayer.Event.EncounteredError, MediaPlayer.Event.EndReached -> notify("failed")
                        }
                    }
                    val media = Media(lib, uri)
                    headers["User-Agent"]?.let { media.addOption(":http-user-agent=$it") }
                    headers["Referer"]?.let { media.addOption(":http-referrer=$it") }
                    media.setHWDecoderEnabled(true, false)
                    player.media = media
                    media.release()
                    player.setVolume(0)
                    player.play()
                }
                label = TextView(activity).apply {
                    setTextColor(Color.WHITE)
                    setBackgroundColor(0xBE101114.toInt())
                    textSize = 17f
                    setPadding(24, 12, 24, 12)
                }
                box.addView(label, FrameLayout.LayoutParams(-2, -2, Gravity.BOTTOM or Gravity.START))
            } catch (_: Exception) {
                notify("failed")
                stop()
            }
        }
    }

    @JavascriptInterface
    fun layout(x: Double, y: Double, width: Double, height: Double, full: Boolean, hz: Int, title: String) {
        if (!listOf(x, y, width, height).all { it.isFinite() && it in 0.0..1.0 }) return
        ui {
            val box = layer ?: return@ui
            val parent = box.parent as ViewGroup
            box.layoutParams = FrameLayout.LayoutParams(
                (parent.width * width).roundToInt(), (parent.height * height).roundToInt()
            ).apply {
                leftMargin = (parent.width * x).roundToInt()
                topMargin = (parent.height * y).roundToInt()
            }
            exo?.volume = if (full) 1f else 0f
            vlc?.setVolume(if (full) 100 else 0)
            refresh(if (full) hz else 0)
            label?.apply {
                text = title.take(110)
                visibility = View.VISIBLE
                postDelayed({ visibility = View.GONE }, 2800)
            }
        }
    }

    private fun screenModes(): List<android.view.Display.Mode> {
        val display = activity.window.windowManager.defaultDisplay
        val mode = display.mode
        return display.supportedModes.filter {
            it.physicalWidth == mode.physicalWidth && it.physicalHeight == mode.physicalHeight
        }
    }

    private fun modeFor(hz: Int) = screenModes().filter { it.refreshRate.roundToInt() == hz }
        .minByOrNull { abs(it.refreshRate - hz) }

    private fun refresh(hz: Int) {
        val window = activity.window
        val params = window.attributes
        val match = if (hz > 0) modeFor(hz) else null
        if (match != null) {
            if (savedMode == null) savedMode = params.preferredDisplayModeId
            params.preferredDisplayModeId = match.modeId
        } else {
            params.preferredDisplayModeId = savedMode ?: return
            savedMode = null
        }
        window.attributes = params
    }

    @JavascriptInterface
    fun close() = activity.runOnUiThread { stop() }

    fun stop() {
        releaseVideo()
        refresh(0)
    }

    private fun releaseVideo() {
        generation++
        decoder = null
        buffering = null
        exo?.release()
        exo = null
        vlc?.apply {
            setEventListener(null)
            stop()
            detachViews()
            release()
        }
        vlc = null
        library?.release()
        library = null
        layer?.let { (it.parent as? ViewGroup)?.removeView(it) }
        layer = null
        label = null
    }
}
