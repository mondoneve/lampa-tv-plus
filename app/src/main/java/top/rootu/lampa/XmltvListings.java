package top.rootu.lampa;

import java.io.*;
import java.util.*;
import java.util.zip.GZIPInputStream;
import java.text.SimpleDateFormat;
import java.nio.charset.StandardCharsets;

/** Streaming reader for the UTF-8 XMLTV feeds used by TV+. No DTD or external entities. */
public final class XmltvListings {
    public interface Entry {
        void add(String channel, long start, long stop, String title);
    }

    private static String attr(String line, String key) {
        String token = " " + key + "=\"";
        int pos = line.indexOf(token);
        if (pos < 0) return "";
        int start = pos + token.length(), end = line.indexOf('"', start);
        return end < 0 ? "" : line.substring(start, end);
    }

    public static void read(InputStream raw, Set<String> wanted, long now, Entry out) throws IOException {
        SimpleDateFormat fmt = new SimpleDateFormat("yyyyMMddHHmmss Z", Locale.US);
        fmt.setLenient(false);
        byte[] chunk = new byte[65536], line = new byte[8192];
        String id = null;
        long from = 0, to = 0, total = 0;
        int n = 0, count = 0;
        BufferedInputStream buffered = new BufferedInputStream(raw, 65536);
        buffered.mark(2);
        boolean gzip = buffered.read() == 0x1f && buffered.read() == 0x8b;
        buffered.reset();
        boolean titleOpen = false;
        try (InputStream input = gzip ? new GZIPInputStream(buffered, 65536) : buffered) {
            int length;
            while ((length = input.read(chunk)) != -1) {
                total += length;
                if (total > 600L * 1024 * 1024 || Thread.currentThread().isInterrupted())
                    throw new IOException("Guide interrupted or too large");
                for (int i = 0; i < length; i++) {
                    byte b = chunk[i];
                    // Tokenize tags, retaining title text through its closing tag.
                    if (b == '<' && !titleOpen) n = 0;
                    if (n == 0 && b != '<') continue;
                    if (n < line.length) line[n++] = b;
                    if (b != '>') continue;
                    if (id != null && !titleOpen && n >= 7 && line[1] == 't' &&
                        line[2] == 'i' && line[3] == 't' && line[4] == 'l' && line[5] == 'e' &&
                        (line[6] == ' ' || line[6] == '>') && line[n-2] != '/') {
                        titleOpen = true;
                        continue;
                    }
                    titleOpen = false;
                    int len = n;
                    n = 0;
                    if (len < 7 || len == line.length || line[0] != '<') continue;
                    if (line[1] == 'p' && line[2] == 'r') {
                        id = null;
                        String tag = new String(line, 0, len, StandardCharsets.UTF_8);
                        if (!tag.startsWith("<programme ")) continue;
                        String channel = attr(tag, "channel");
                        if (!wanted.contains(channel)) continue;
                        try {
                            from = fmt.parse(attr(tag,"start")).getTime();
                            to = fmt.parse(attr(tag,"stop")).getTime();
                        } catch (java.text.ParseException | RuntimeException ignored) { continue; }
                        if (to > now && to > from && from < now + 48L * 3600000) id = channel;
                    } else if (id != null && line[1] == 't') {
                        String text = new String(line, 0, len, StandardCharsets.UTF_8);
                        if (!text.startsWith("<title ") && !text.startsWith("<title>")) continue;
                        int pos = text.indexOf('>') + 1, end = text.indexOf("</title>");
                        if (pos > 0 && end > pos) {
                            String title = text.substring(pos, Math.min(end,pos + 240)).trim()
                                .replace("&quot;", "\"").replace("&apos;", "'").replace("&#39;", "'")
                                .replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&");
                            if (!title.isEmpty()) out.add(id, from, to, title);
                            if (++count >= 4000) return;
                        }
                        id = null;
                    } else if (line[1] == '/') id = null;
                }
            }
        }
    }
}
