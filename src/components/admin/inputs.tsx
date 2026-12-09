"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Plus, Trash2, Upload, X } from "lucide-react";
import { useToast } from "@/components/providers/ToastProvider";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/utils";

/** آپلود فایل به /api/upload و بازگشت آدرس نهایی */
export async function uploadFile(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "آپلود انجام نشد");
  return String(data.url ?? "");
}

/** دکمه آپلود با نشانگر بارگذاری */
export function UploadButton({
  onDone,
  accept = "image/*",
  label = "آپلود فایل",
  multiple = false,
}: {
  onDone: (urls: string[]) => void;
  accept?: string;
  label?: string;
  multiple?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setBusy(true);
    try {
      const urls: string[] = [];
      for (const f of files) urls.push(await uploadFile(f));
      onDone(urls.filter(Boolean));
      toast("آپلود انجام شد", "success");
    } catch (err) {
      toast(err instanceof Error ? err.message : "آپلود انجام نشد", "error");
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  }

  return (
    <>
      <input
        ref={ref}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={onChange}
        className="hidden"
      />
      <button
        type="button"
        disabled={busy}
        onClick={() => ref.current?.click()}
        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-[11.5px] font-bold text-white/70 transition hover:border-gold-400/40 hover:text-gold-200 disabled:opacity-50"
      >
        {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
        {busy ? "در حال آپلود…" : label}
      </button>
    </>
  );
}

/** ورودی تصویر: آدرس دستی + آپلود + پیش‌نمایش */
export function ImageInput({
  value,
  onChange,
  accept = "image/*",
  isFile = false,
}: {
  value: string;
  onChange: (v: string) => void;
  accept?: string;
  isFile?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      {!isFile && (
        <span className="relative block h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10">
          {value ? (
            <SmartImage src={value} alt="پیش‌نمایش" />
          ) : (
            <span className="grid h-full w-full place-items-center bg-white/[0.03] text-white/25">
              <ImagePlus className="h-5 w-5" strokeWidth={1.5} />
            </span>
          )}
        </span>
      )}
      <div className="flex-1 space-y-2">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          dir="ltr"
          placeholder="https://…"
          className="field text-left"
        />
        <div className="flex items-center gap-2">
          <UploadButton
            accept={accept}
            label={isFile ? "آپلود فایل PDF" : "آپلود تصویر"}
            onDone={(urls) => onChange(urls[0] ?? "")}
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/25 bg-rose-400/10 px-3 py-2 text-[11.5px] font-bold text-rose-200 transition hover:bg-rose-400/20"
            >
              <X className="h-3.5 w-3.5" />
              حذف
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** ورودی برچسب/چند مقداری */
export function TagsInput({
  value,
  onChange,
  placeholder = "مقدار را نوشته و Enter بزنید",
  withUpload = false,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  withUpload?: boolean;
}) {
  const [draft, setDraft] = useState("");

  const add = (raw: string) => {
    const parts = raw
      .split(",")
      .map((p) => p.trim())
      .filter((p) => p.length > 0 && !value.includes(p));
    if (parts.length > 0) onChange([...value, ...parts]);
    setDraft("");
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-2.5">
        {value.map((v) => (
          <span
            key={v}
            className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-gold-400/25 bg-gold-400/10 px-2 py-1 text-[11px] text-gold-100"
          >
            <span className="truncate" dir="auto">{v}</span>
            <button
              type="button"
              onClick={() => onChange(value.filter((x) => x !== v))}
              className="text-gold-200/60 transition hover:text-rose-300"
              aria-label={`حذف ${v}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add(draft);
            }
            if (e.key === "Backspace" && !draft && value.length > 0) {
              onChange(value.slice(0, -1));
            }
          }}
          onBlur={() => draft && add(draft)}
          placeholder={placeholder}
          className="min-w-[9rem] flex-1 bg-transparent px-1 py-1 text-[12px] text-white outline-none placeholder:text-white/25"
        />
      </div>
      {withUpload && (
        <UploadButton
          multiple
          label="آپلود تصاویر"
          onDone={(urls) => onChange([...value, ...urls.filter((u) => !value.includes(u))])}
        />
      )}
    </div>
  );
}

export type ImageRow = { url: string; alt?: string | null; order?: number };

/** گالری تصاویر محصول با ترتیب و متن جانشین */
export function ImagesInput({
  value,
  onChange,
}: {
  value: ImageRow[];
  onChange: (v: ImageRow[]) => void;
}) {
  const update = (i: number, patch: Partial<ImageRow>) =>
    onChange(value.map((row, idx) => (idx === i ? { ...row, ...patch } : row)));

  const move = (i: number, dir: -1 | 1) => {
    const next = [...value];
    const target = i + dir;
    if (target < 0 || target >= next.length) return;
    [next[i], next[target]] = [next[target], next[i]];
    onChange(next.map((r, idx) => ({ ...r, order: idx })));
  };

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <ul className="space-y-2.5">
          {value.map((row, i) => (
            <li
              key={`${row.url}-${i}`}
              className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-2.5"
            >
              <span className="relative block h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10">
                <SmartImage src={row.url} alt={row.alt ?? ""} />
              </span>
              <div className="flex-1 space-y-2">
                <input
                  value={row.url}
                  onChange={(e) => update(i, { url: e.target.value })}
                  dir="ltr"
                  className="field py-2 text-left text-[11.5px]"
                  placeholder="https://…"
                />
                <input
                  value={row.alt ?? ""}
                  onChange={(e) => update(i, { alt: e.target.value })}
                  className="field py-2 text-[11.5px]"
                  placeholder="توضیح تصویر (alt) برای سئو"
                />
              </div>
              <div className="flex shrink-0 flex-col gap-1">
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  className="rounded-lg border border-white/10 px-2 py-1 text-[10px] text-white/50 transition hover:text-gold-200"
                  aria-label="انتقال به بالا"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  className="rounded-lg border border-white/10 px-2 py-1 text-[10px] text-white/50 transition hover:text-gold-200"
                  aria-label="انتقال به پایین"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => onChange(value.filter((_, idx) => idx !== i))}
                  className="rounded-lg border border-rose-400/25 bg-rose-400/10 px-2 py-1 text-rose-200 transition hover:bg-rose-400/20"
                  aria-label="حذف تصویر"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <UploadButton
          multiple
          label="آپلود تصاویر"
          onDone={(urls) =>
            onChange([
              ...value,
              ...urls.map((url, idx) => ({ url, alt: "", order: value.length + idx })),
            ])
          }
        />
        <button
          type="button"
          onClick={() => onChange([...value, { url: "", alt: "", order: value.length }])}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-[11.5px] font-bold text-white/70 transition hover:border-gold-400/40 hover:text-gold-200"
        >
          <Plus className="h-3.5 w-3.5" />
          افزودن با آدرس
        </button>
      </div>
    </div>
  );
}

export type SpecRow = { key: string; value: string; order?: number };

/** مشخصات فنی کلید/مقدار */
export function SpecsInput({
  value,
  onChange,
}: {
  value: SpecRow[];
  onChange: (v: SpecRow[]) => void;
}) {
  const update = (i: number, patch: Partial<SpecRow>) =>
    onChange(value.map((row, idx) => (idx === i ? { ...row, ...patch } : row)));

  return (
    <div className="space-y-2.5">
      {value.map((row, i) => (
        <div key={i} className="flex items-center gap-2.5">
          <input
            value={row.key}
            onChange={(e) => update(i, { key: e.target.value })}
            placeholder="عنوان (مثلاً جنس بدنه)"
            className="field w-2/5 py-2 text-[11.5px]"
          />
          <input
            value={row.value}
            onChange={(e) => update(i, { value: e.target.value })}
            placeholder="مقدار (مثلاً ام‌دی‌اف ۱۸ میل ضدخش)"
            className="field flex-1 py-2 text-[11.5px]"
          />
          <button
            type="button"
            onClick={() => onChange(value.filter((_, idx) => idx !== i))}
            className="shrink-0 rounded-xl border border-rose-400/25 bg-rose-400/10 p-2 text-rose-200 transition hover:bg-rose-400/20"
            aria-label="حذف مشخصه"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...value, { key: "", value: "", order: value.length }])}
        className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-[11.5px] font-bold text-white/70 transition hover:border-gold-400/40 hover:text-gold-200"
      >
        <Plus className="h-3.5 w-3.5" />
        افزودن مشخصه
      </button>
    </div>
  );
}

/** کلید روشن/خاموش شیشه‌ای */
export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-[12px] font-bold transition",
        checked
          ? "border-gold-400/35 bg-gold-400/10 text-gold-100"
          : "border-white/10 bg-white/[0.03] text-white/50"
      )}
    >
      {label}
      <span
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full transition",
          checked ? "bg-gold-400/70" : "bg-white/15"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all",
            checked ? "right-0.5" : "right-4"
          )}
        />
      </span>
    </button>
  );
}
