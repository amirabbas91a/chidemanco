/** تبدیل لینک ویدیو (آپارات، یوتیوب، فایل mp4) به آدرس قابل نمایش در iframe */
export function toEmbedUrl(url: string): { kind: "iframe" | "video"; src: string } {
  const raw = (url ?? "").trim();
  if (!raw) return { kind: "iframe", src: "" };

  // فایل ویدیویی مستقیم
  if (/\.(mp4|webm|ogg|m3u8)(\?.*)?$/i.test(raw)) return { kind: "video", src: raw };

  // آپارات — https://www.aparat.com/v/abc12
  const aparat = raw.match(/aparat\.com\/v\/([A-Za-z0-9_-]+)/);
  if (aparat) {
    return {
      kind: "iframe",
      src: `https://www.aparat.com/video/video/embed/videohash/${aparat[1]}/vt/frame`,
    };
  }
  if (raw.includes("aparat.com/video/video/embed")) return { kind: "iframe", src: raw };

  // یوتیوب
  const yt =
    raw.match(/youtube\.com\/watch\?v=([A-Za-z0-9_-]{6,})/) ||
    raw.match(/youtu\.be\/([A-Za-z0-9_-]{6,})/) ||
    raw.match(/youtube\.com\/embed\/([A-Za-z0-9_-]{6,})/);
  if (yt) return { kind: "iframe", src: `https://www.youtube.com/embed/${yt[1]}?rel=0` };

  // ویمئو
  const vimeo = raw.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return { kind: "iframe", src: `https://player.vimeo.com/video/${vimeo[1]}` };

  return { kind: "iframe", src: raw };
}
