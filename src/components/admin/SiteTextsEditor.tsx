"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown, Eraser, Loader2, RotateCcw, Save, Search, Type,
} from "lucide-react";
import { useToast } from "@/components/providers/ToastProvider";
import { ImageInput } from "@/components/admin/inputs";
import { CONTENT_GROUPS, type ContentEntry } from "@/lib/contentRegistry";
import { ICON_OPTIONS } from "@/lib/icons";
import { cn } from "@/lib/utils";

type Values = Record<string, string>;

/** ویرایشگر همه متن‌های سایت — گروه‌بندی‌شده با جست‌وجو و ابزار خالی‌سازی */
export function SiteTextsEditor() {
  const { toast } = useToast();
  const [values, setValues] = useState<Values>({});
  const [initial, setInitial] = useState<Values>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyTool, setBusyTool] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string[]>([CONTENT_GROUPS[0]?.id ?? ""]);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/texts", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "خواندن متن‌ها انجام نشد");
      setValues(data.values ?? {});
      setInitial(data.values ?? {});
    } catch (e) {
      toast(e instanceof Error ? e.message : "خواندن متن‌ها انجام نشد", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dirty = useMemo(
    () => Object.keys(values).filter((k) => values[k] !== initial[k]),
    [values, initial]
  );

  const q = query.trim();
  const groups = useMemo(() => {
    if (!q) return CONTENT_GROUPS;
    const match = (e: ContentEntry) =>
      e.label.includes(q) || e.key.includes(q) || (values[e.key] ?? "").includes(q);
    return CONTENT_GROUPS.map((g) => ({ ...g, items: g.items.filter(match) })).filter(
      (g) => g.items.length > 0
    );
  }, [q, values]);

  /* ------------------------------- عملیات ------------------------------- */

  const save = async () => {
    if (dirty.length === 0) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/texts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: dirty.map((key) => ({ key, value: values[key] })) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "ذخیره انجام نشد");
      setInitial({ ...values });
      toast(`${data.count} متن ذخیره شد`, "success");
    } catch (e) {
      toast(e instanceof Error ? e.message : "ذخیره انجام نشد", "error");
    } finally {
      setSaving(false);
    }
  };

  const tool = async (mode: "flatten" | "reset" | "seed", group?: string, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return;
    const id = `${mode}:${group ?? "all"}`;
    setBusyTool(id);
    try {
      const url = `/api/admin/texts?mode=${mode}${group ? `&group=${encodeURIComponent(group)}` : ""}`;
      const res = await fetch(url, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "عملیات انجام نشد");
      await load();
      toast(
        mode === "flatten"
          ? "متن‌ها خالی شدند"
          : mode === "reset"
            ? "متن‌های پیش‌فرض بازگردانده شد"
            : "متن‌های پیش‌فرض ثبت شد",
        "success"
      );
    } catch (e) {
      toast(e instanceof Error ? e.message : "عملیات انجام نشد", "error");
    } finally {
      setBusyTool(null);
    }
  };

  const toggle = (id: string) =>
    setOpen((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  /* ------------------------------- نمایش ------------------------------- */

  if (loading) {
    return (
      <div className="grid place-items-center rounded-3xl border border-white/[0.07] bg-white/[0.02] py-20 text-white/40">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Toolbar
        query={query}
        onQuery={setQuery}
        busyTool={busyTool}
        onFlattenAll={() =>
          tool(
            "flatten",
            undefined,
            "همه متن‌های سایت خالی می‌شوند و سایت کاملاً بدون متن نمایش داده می‌شود. مطمئن هستید؟"
          )
        }
        onResetAll={() =>
          tool("reset", undefined, "همه متن‌ها به مقدار پیش‌فرض برمی‌گردند. مطمئن هستید؟")
        }
      />

      {groups.length === 0 && (
        <p className="rounded-3xl border border-white/[0.07] bg-white/[0.02] px-5 py-10 text-center text-[12px] text-white/40">
          متنی با این عبارت پیدا نشد.
        </p>
      )}

      {groups.map((g) => {
        const isOpen = Boolean(q) || open.includes(g.id);
        const changed = g.items.filter((e) => values[e.key] !== initial[e.key]).length;
        return (
          <section
            key={g.id}
            className="overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02]"
          >
            <header className="flex flex-wrap items-center gap-2 border-b border-white/[0.07] px-4 py-3">
              <button
                type="button"
                onClick={() => toggle(g.id)}
                className="flex flex-1 items-center gap-2.5 text-right"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-gold-300">
                  <Type className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <span className="flex-1">
                  <span className="block text-[12.5px] font-bold text-white">{g.title}</span>
                  {g.description && (
                    <span className="mt-0.5 block text-[10.5px] leading-5 text-white/40">
                      {g.description}
                    </span>
                  )}
                </span>
                {changed > 0 && (
                  <span className="rounded-lg border border-gold-400/30 bg-gold-400/10 px-2 py-0.5 text-[10px] font-bold text-gold-100">
                    {changed} تغییر
                  </span>
                )}
                <ChevronDown
                  className={cn("h-4 w-4 shrink-0 text-white/35 transition", isOpen && "rotate-180")}
                />
              </button>

              <div className="flex items-center gap-1.5">
                <GroupTool
                  label="خالی کردن"
                  busy={busyTool === `flatten:${g.id}`}
                  onClick={() => tool("flatten", g.id, `همه متن‌های «${g.title}» خالی شوند؟`)}
                />
                <GroupTool
                  label="پیش‌فرض"
                  busy={busyTool === `reset:${g.id}`}
                  onClick={() => tool("reset", g.id, `متن‌های «${g.title}» به حالت پیش‌فرض برگردند؟`)}
                />
              </div>
            </header>

            {isOpen && (
              <div className="space-y-3.5 p-4">
                {g.items.map((e) => (
                  <Field
                    key={e.key}
                    entry={e}
                    value={values[e.key] ?? ""}
                    changed={values[e.key] !== initial[e.key]}
                    onChange={(v) => setValues((prev) => ({ ...prev, [e.key]: v }))}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}

      <SaveBar count={dirty.length} saving={saving} onSave={save} />
    </div>
  );
}

/* =========================== اجزای کوچک =========================== */

function Toolbar({
  query,
  onQuery,
  busyTool,
  onFlattenAll,
  onResetAll,
}: {
  query: string;
  onQuery: (v: string) => void;
  busyTool: string | null;
  onFlattenAll: () => void;
  onResetAll: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-3">
      <span className="relative flex-1 min-w-[14rem]">
        <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
        <input
          value={query}
          onChange={(ev) => onQuery(ev.target.value)}
          placeholder="جست‌وجو در عنوان یا متن…"
          className="field !pr-10"
        />
      </span>

      <button
        type="button"
        onClick={onFlattenAll}
        disabled={busyTool !== null}
        className="inline-flex items-center gap-2 rounded-xl border border-rose-400/25 bg-rose-400/10 px-3.5 py-2.5 text-[11.5px] font-bold text-rose-200 transition hover:bg-rose-400/20 disabled:opacity-50"
      >
        {busyTool === "flatten:all" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Eraser className="h-3.5 w-3.5" />
        )}
        خالی کردن همه متن‌ها
      </button>

      <button
        type="button"
        onClick={onResetAll}
        disabled={busyTool !== null}
        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-[11.5px] font-bold text-white/70 transition hover:border-gold-400/40 hover:text-gold-200 disabled:opacity-50"
      >
        {busyTool === "reset:all" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <RotateCcw className="h-3.5 w-3.5" />
        )}
        بازگشت به متن‌های پیش‌فرض
      </button>
    </div>
  );
}

function GroupTool({
  label,
  busy,
  onClick,
}: {
  label: string;
  busy: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10.5px] font-bold text-white/55 transition hover:border-gold-400/35 hover:text-gold-200 disabled:opacity-50"
    >
      {busy ? "…" : label}
    </button>
  );
}

function SaveBar({
  count,
  saving,
  onSave,
}: {
  count: number;
  saving: boolean;
  onSave: () => void;
}) {
  return (
    <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-ink-900/80 px-4 py-3 backdrop-blur-xl">
      <p className="text-[11.5px] text-white/50">
        {count > 0 ? `${count} متن تغییر کرده و ذخیره نشده است` : "همه تغییرات ذخیره شده است"}
      </p>
      <button
        type="button"
        onClick={onSave}
        disabled={saving || count === 0}
        className="inline-flex items-center gap-2 rounded-xl border border-gold-400/35 bg-gold-400/15 px-4 py-2.5 text-[12px] font-bold text-gold-100 transition hover:bg-gold-400/25 disabled:opacity-40"
      >
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        ذخیره تغییرات
      </button>
    </div>
  );
}

function Field({
  entry,
  value,
  changed,
  onChange,
}: {
  entry: ContentEntry;
  value: string;
  changed: boolean;
  onChange: (v: string) => void;
}) {
  const isIcon = entry.key.endsWith(".icon");
  const long = entry.type === "textarea" || entry.type === "html";

  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-2">
        <span className="text-[11.5px] font-bold text-white/75">{entry.label}</span>
        {changed && (
          <span className="rounded-md border border-gold-400/30 bg-gold-400/10 px-1.5 py-px text-[9.5px] font-bold text-gold-100">
            تغییر یافته
          </span>
        )}
        {!value.trim() && (
          <span className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-px text-[9.5px] text-white/35">
            خالی
          </span>
        )}
      </span>

      {isIcon ? (
        <select value={value} onChange={(e) => onChange(e.target.value)} className="field">
          <option value="">— بدون آیکون —</option>
          {ICON_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : entry.type === "image" ? (
        <ImageInput value={value} onChange={onChange} />
      ) : long ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={entry.type === "html" ? 6 : 3}
          className="field leading-7"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          dir={entry.type === "link" ? "ltr" : "auto"}
          className={cn("field", entry.type === "link" && "text-left")}
        />
      )}

      <span className="mt-1 block text-[9.5px] text-white/25" dir="ltr">
        {entry.key}
      </span>
      {entry.hint && <span className="mt-1 block text-[10px] text-white/35">{entry.hint}</span>}
    </label>
  );
}
