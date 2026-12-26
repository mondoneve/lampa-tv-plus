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

    private val lowRam = activity.getSystemService(android.app.ActivityManager::class.java)?.isLowRamDevice == true

    @JavascriptInterface
    fun lowMemory(): Boolean = lowRam

    private val cacheOptions = listOf(400, 900, 1800, 3000, 6000, 9000)

    @JavascriptInterface
    fun settings(first: Boolean, current: String, hz: Boolean, preview: Boolean, cache: Int) = ui {
        if (dialog?.isShowing == true) return@ui
        fun result(command: String, value: String = "") {
            val arg = org.json.JSONObject.quote(value)
            web?.evaluateJavascript("window.tvOption && window.tvOption('$command',$arg)", null)
        }
        fun playlist() {
            val field = android.widget.EditText(activity).apply {
                hint = "https://…/playlist.m3u"
                setSingleLine()
                inputType = android.text.InputType.TYPE_CLASS_TEXT or android.text.InputType.TYPE_TEXT_VARIATION_URI
            }
            val prompt = android.app.AlertDialog.Builder(activity)
                .setTitle("Адрес плейлиста AceServe (HTTPS)")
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
            val names = arrayOf("libVLC", "ExoPlayer", "WebView (HLS)")
            val engines = arrayOf("vlc", "exo", "web")
            val display = activity.window.windowManager.defaultDisplay
            val rate = display.mode.refreshRate.roundToInt()
            val frequency = when {
                current == "web" -> "Частота · управляет WebView"
                mode50() == null -> "50 Гц недоступны при этом разрешении"
                hz -> "На весь экран · запрос 50 Гц"
                else -> "На весь экран · системная частота"
            }
            val choices = names.mapIndexed { i, text ->
                if (current == engines[i]) "✓  $text" else text
            } + listOf(
                "Предпросмотр · " + if (preview) "вкл" else "выкл",
                frequency,
                "Сетевой буфер libVLC · $cache мс",
                "Открыть во внешнем плеере", "Сменить плейлист",
                "Сбросить настройки плеера"
            )
            dialog = android.app.AlertDialog.Builder(activity)
                .setTitle("Телеканалы · экран сейчас $rate Гц")
                .setItems(choices.toTypedArray()) { _, i ->
                    when (i) {
                        in 0..2 -> result("engine", engines[i])
                        3 -> result("preview")
                        4 -> if (current != "web" && mode50() != null) result("refresh")
                        5 -> {
                            val labels = cacheOptions.map { ms ->
                                when (ms) {
                                    400 -> "400 мс · минимальный"
                                    900 -> "900 мс · стандартный"
                                    else -> "$ms мс"
                                }
                            }.toTypedArray()
                            dialog = android.app.AlertDialog.Builder(activity)
                                .setTitle("Сетевой буфер libVLC")
                                .setSingleChoiceItems(labels, cacheOptions.indexOf(cache)) { picker, index ->
                                    picker.dismiss()
                                    result("cache", cacheOptions[index].toString())
                                }.show()
                        }
                        6 -> result("external")
                        7 -> playlist()
                        8 -> result("reset")
                    }
                }.show()
        }
    }

    fun dismiss() {
        dialog?.dismiss()
        dialog = null
        stop()
    }

    private fun ui(action: () -> Unit) = activity.runOnUiThread {
        if (activity.lifecycle.currentState.isAtLeast(Lifecycle.State.RESUMED) &&
            accepts(web?.url)) action()
    }

    @JavascriptInterface
    fun play(id: String, engine: String, ticket: Int, cache: Int) {
        if (!id.matches(Regex("[a-fA-F0-9]{40}")) || engine !in listOf("vlc", "exo")) return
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
                val uri = Uri.parse("http://127.0.0.1:6878/ace/getstream?id=$id")
                if (engine == "exo") {
                    val surface = PlayerView(activity).apply { useController = false }
                    box.addView(surface)
                    val player = ExoPlayer.Builder(activity).build()
                    exo = player
                    surface.player = player
                    player.volume = 0f
                    player.addListener(object : Player.Listener {
                        override fun onRenderedFirstFrame() = notify("live")
                        override fun onPlayerError(error: PlaybackException) = notify("failed")
                        override fun onPlaybackStateChanged(state: Int) {
                            if (state == Player.STATE_ENDED) notify("failed")
                        }
                    })
                    player.setMediaItem(MediaItem.Builder().setUri(uri)
                        .setMimeType(MimeTypes.VIDEO_MP2T).build())
                    player.prepare()
                    player.play()
                } else {
                    val surface = VLCVideoLayout(activity)
                    box.addView(surface)
                    val ms = cache.takeIf { it in cacheOptions } ?: 900
                    val lib = LibVLC(activity.applicationContext, arrayListOf("--network-caching=$ms"))
                    library = lib
                    val player = MediaPlayer(lib)
                    vlc = player
                    player.attachViews(surface, null, false, false)
                    player.setEventListener { event ->
                        when (event.type) {
                            MediaPlayer.Event.Vout -> if (event.voutCount > 0) notify("live")
                            MediaPlayer.Event.EncounteredError, MediaPlayer.Event.EndReached -> notify("failed")
                        }
                    }
                    val media = Media(lib, uri)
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
    fun layout(x: Double, y: Double, width: Double, height: Double, full: Boolean, hz: Boolean, title: String) {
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
            refresh(full && hz)
            label?.apply {
                text = title.take(110)
                visibility = View.VISIBLE
                postDelayed({ visibility = View.GONE }, 2800)
            }
        }
    }

    private fun mode50(): android.view.Display.Mode? {
        val display = activity.window.windowManager.defaultDisplay
        val mode = display.mode
        return display.supportedModes.firstOrNull {
            it.physicalWidth == mode.physicalWidth && it.physicalHeight == mode.physicalHeight &&
                abs(it.refreshRate - 50f) < 0.1f
        }
    }

    private fun refresh(request50: Boolean) {
        val window = activity.window
        val params = window.attributes
        if (request50) {
            val match = mode50() ?: return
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
        refresh(false)
    }

    private fun releaseVideo() {
        generation++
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
