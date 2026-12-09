"use client";

import { useEffect, useRef, useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * تصویر مقاوم و سریع:
 * - تصاویر priority بدون مخفی‌سازی و بدون تاخیر هیدریشن بلافاصله نمایش داده می‌شوند.
 * - برای تصاویر lazy، اگر قبل از هیدریشن لود شده باشند از طریق img.complete فوراً ظاهر می‌شوند.
 */
export function SmartImage({
  src,
  alt,
  className,
  wrapperClassName,
  priority = false,
  sizes,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(priority);
  const valid = Boolean(src && src.trim().length > 3) && !failed;

  useEffect(() => {
    setFailed(false);
    if (priority) {
      setLoaded(true);
      return;
    }
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src, priority]);

  return (
    <span className={cn("relative block h-full w-full overflow-hidden bg-ink-850", wrapperClassName)}>
      {valid ? (
        <>
          {!loaded && (
            <span className="absolute inset-0 bg-gradient-to-tl from-white/[0.02] via-white/[0.06] to-white/[0.02]" />
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={src as string}
            alt={alt}
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding={priority ? "sync" : "async"}
            onError={() => setFailed(true)}
            onLoad={() => setLoaded(true)}
            className={cn(
              "h-full w-full object-cover",
              !priority && "transition-opacity duration-200",
              loaded ? "opacity-100" : "opacity-0",
              className
            )}
          />
        </>
      ) : (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(120%_100%_at_50%_0%,rgba(255,255,255,0.07),transparent_70%)] text-white/25">
          <ImageOff className="h-7 w-7" strokeWidth={1.4} />
          <span className="text-[10px]">تصویر موجود نیست</span>
        </span>
      )}
    </span>
  );
}
