import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { getNavCategories } from "@/lib/queries";
import { getMenu, getSiteInfo, getStoredTexts, getT, pick } from "@/lib/content";
import { Aurora } from "@/components/ui/Aurora";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { CartProvider } from "@/components/providers/CartProvider";
import { ContentProvider } from "@/components/providers/ContentProvider";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-vazir",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteInfo();
  const title = site.title || site.name || site.domain;
  const description = site.description;

  return {
    metadataBase: new URL(site.url),
    title: site.name ? { default: title, template: `%s | ${site.name}` } : title,
    description: description || undefined,
    applicationName: site.name || undefined,
    keywords: site.keywords.length > 0 ? site.keywords : undefined,
    authors: site.name ? [{ name: site.name, url: site.url }] : undefined,
    creator: site.name || undefined,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "fa_IR",
      url: site.url,
      siteName: site.name || undefined,
      title,
      description: description || undefined,
      // پیش‌تر OG image نداشت؛ بدون تصویر، نمایش در گوگل و شبکه‌های
      // اجتماعی ضعیف می‌شد. تصویر هیروی اصلی سایت استفاده می‌شود.
      images: [{ url: "/images/hero/hero-1.webp", alt: site.name || undefined }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: description || undefined,
      images: ["/images/hero/hero-1.webp"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: [{ url: "/favicon.ico" }],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/manifest.webmanifest",
    formatDetection: { telephone: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#05070d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [catalogCats, shopCats, t, site, menu, stored] = await Promise.all([
    getNavCategories("CATALOG"),
    getNavCategories("SHOP"),
    getT(),
    getSiteInfo(),
    getMenu(),
    getStoredTexts(),
  ]);

  const skip = t("header.skipToContent");
  const whatsapp = site.socials.find((s) => s.id === "whatsapp")?.url;

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    url: site.url,
    ...(site.name ? { name: site.name } : {}),
    ...(site.phoneHref ? { telephone: site.phoneHref.replace("tel:", "") } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(site.description ? { description: site.description } : {}),
    ...(site.address
      ? {
          address: {
            "@type": "PostalAddress",
            addressCountry: "IR",
            streetAddress: site.address,
          },
        }
      : {}),
    ...(site.socials.length > 0 ? { sameAs: site.socials.map((s) => s.url) } : {}),
  };

  /** داده ساخت‌یافته وب‌سایت + جستجوی داخلی (Sitelinks Searchbox گوگل) */
  const webSiteLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: site.url,
    inLanguage: "fa-IR",
    ...(site.name ? { name: site.name } : {}),
    ...(site.description ? { description: site.description } : {}),
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/products?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteLd) }}
        />
      </head>
      <body className="min-h-screen">
        <Aurora />
        <ToastProvider>
          <ContentProvider values={stored}>
            <CartProvider>
              {skip && (
                <a
                  href="#main"
                  className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[300] focus:rounded-xl focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-ink-950"
                >
                  {skip}
                </a>
              )}

              <Header
                categories={catalogCats}
                shopCategories={shopCats}
                site={site}
                menu={menu}
                txt={pick(t, "header.")}
                mega={pick(t, "megamenu.")}
                drawer={pick(t, "drawer.")}
                search={pick(t, "search.")}
              />

              <main id="main" className="relative pt-[6.5rem] md:pt-[7.25rem]">
                {children}
              </main>

              <Footer categories={catalogCats} />
              <CartDrawer />
              <FloatingActions
                whatsapp={whatsapp}
                phoneHref={site.phoneHref}
                phoneFa={site.phoneFa}
                txt={pick(t, "floating.")}
              />
            </CartProvider>
          </ContentProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
