import type { MetadataRoute } from "next";
import { getSiteInfo } from "@/lib/content";

export const revalidate = 3600;

/** فایل معرفی وب‌اپ — نام و آیکون‌ها از پنل مدیریت و نشان برند می‌آید */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const site = await getSiteInfo();

  return {
    name: site.name || site.domain,
    short_name: site.short || site.name || site.domain,
    description: site.description || undefined,
    start_url: "/",
    display: "standalone",
    dir: "rtl",
    lang: "fa-IR",
    background_color: "#05070d",
    theme_color: "#05070d",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
