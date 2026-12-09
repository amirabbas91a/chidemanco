import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title?: string;
  highlight?: string;
  description?: string;
  align?: "center" | "start";
  className?: string;
}) {
  const hasTitle = Boolean(title?.trim() || highlight?.trim());
  const hasAny = hasTitle || Boolean(eyebrow?.trim()) || Boolean(description?.trim());

  // اگر همه متن‌ها از پنل مدیریت خالی شده باشند، سرتیتر رندر نمی‌شود.
  if (!hasAny) return null;

  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:gap-4",
        align === "center" ? "items-center text-center" : "items-start text-right",
        className
      )}
    >
      {eyebrow && (
        <Reveal direction="none">
          <span className="badge-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-300 shadow-[0_0_10px_2px_rgba(233,193,105,0.7)]" />
            {eyebrow}
          </span>
        </Reveal>
      )}

      {hasTitle && (
        <Reveal delay={0.06}>
          <h2 className="max-w-3xl text-balance text-[1.55rem] font-black leading-[1.55] sm:text-3xl sm:leading-[1.5] md:text-4xl lg:text-[2.7rem]">
            {title}{" "}
            {highlight && <span className="text-gradient-gold">{highlight}</span>}
          </h2>
        </Reveal>
      )}

      {description && (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "max-w-2xl text-sm leading-[2.1] text-white/55 md:text-[15px]",
              align === "center" && "mx-auto"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}

      <Reveal delay={0.18} direction="none">
        <span
          className={cn(
            "block h-px w-28 bg-gradient-to-l from-transparent via-gold-400/70 to-transparent",
            align === "center" && "mx-auto"
          )}
        />
      </Reveal>
    </div>
  );
}
