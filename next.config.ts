import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "chidemanco.com" },
      { protocol: "https", hostname: "www.chidemanco.com" },
      { protocol: "https", hostname: "chidemanco.ir" },
      { protocol: "https", hostname: "www.chidemanco.ir" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async redirects() {
    return [
      {
        // یکپارچه‌سازی سئو: همه‌ی دامنه‌های فرعی به دامنه‌ی اصلی
        // www.chidemanco.ir ریدایرکت دائمی می‌شوند تا اعتبار لینک‌ها
        // بین chidemanco.ir، chidemanco.com و www آن‌ها پخش نشود.
        // دامنه‌ی www.chidemanco.ir و آدرس‌های vercel.app درگیر نمی‌شوند.
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "(chidemanco\\.ir|chidemanco\\.com|www\\.chidemanco\\.com)",
          },
        ],
        destination: "https://www.chidemanco.ir/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/images/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
