"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useToast } from "@/components/providers/ToastProvider";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  ImageInput,
  ImagesInput,
  SpecsInput,
  Switch,
  TagsInput,
  type ImageRow,
  type SpecRow,
} from "@/components/admin/inputs";
import { RESOURCE_UI, type Field } from "@/lib/adminFields";
import { ICON_OPTIONS } from "@/lib/icons";
import { ORDER_STATUS_LABELS, PAYMENT_LABELS, ROLE_LABELS } from "@/lib/site";
import { cn, formatDate, formatDateTime, formatPrice, toFa } from "@/lib/utils";

export type CategoryOption = { id: string; name: string; parentName?: string | null };

type FormState = Record<string, any>;

/** رکورد پایگاه داده را به مقادیر فرم تبدیل می‌کند */
function toForm(resource: string, item: any, defaults: FormState): FormState {
  const form: FormState = { ...defaults };
  Object.keys(defaults).forEach((k) => {
    const v = item?.[k];
    if (v === undefined) return;
    if (Array.isArray(defaults[k])) {
      form[k] = Array.isArray(v) ? v : [];
      return;
    }
    if (typeof defaults[k] === "boolean") {
      form[k] = Boolean(v);
      return;
    }
    form[k] = v === null ? "" : v;
  });

  if (resource === "products") {
    form.images = (item?.images ?? []).map((i: any, idx: number) => ({
      url: i.url,
      alt: i.alt ?? "",
      order: i.order ?? idx,
    }));
    form.specs = (item?.specs ?? []).map((s: any, idx: number) => ({
      key: s.key,
      value: s.value,
      order: s.order ?? idx,
    }));
  }
  if (resource === "posts" && item?.publishedAt) {
    form.publishedAt = String(item.publishedAt).slice(0, 10);
  }
  if (resource === "users") form.password = "";
  if (resource === "orders") form.paid = Boolean(item?.paidAt);
  return form;
}

/** نمایش سلول جدول بر اساس نوع ستون */
function Cell({ column, item }: { column: any; item: any }) {
  const raw = item?.[column.name];

  switch (column.render) {
    case "image": {
      const src = Array.isArray(raw) ? raw[0]?.url : raw;
      return (
        <span className="relative block h-11 w-14 overflow-hidden rounded-xl border border-white/10">
          <SmartImage src={src} alt="" />
        </span>
      );
    }
    case "bool":
      return raw ? (
        <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10.5px] text-emerald-200">
          <Check className="h-3 w-3" />
          بله
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10.5px] text-white/40">
          خیر
        </span>
      );
    case "price":
      return (
        <span className="text-[11.5px] font-bold text-gold-200">
          {raw ? `${formatPrice(raw)} تومان` : "تماس بگیرید"}
        </span>
      );
    case "date":
      return <span className="text-[11px] text-white/45">{formatDate(raw)}</span>;
    case "type":
      return (
        <span
          className={cn(
            "rounded-lg border px-2 py-0.5 text-[10.5px]",
            raw === "SHOP"
              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
              : "border-brand-400/30 bg-brand-400/10 text-brand-100"
          )}
        >
          {raw === "SHOP" ? "فروشگاه" : "کاتالوگ"}
        </span>
      );
    case "status":
      return (
        <span className="rounded-lg border border-gold-400/25 bg-gold-400/10 px-2 py-0.5 text-[10.5px] text-gold-100">
          {ORDER_STATUS_LABELS[raw] ?? raw}
        </span>
      );
    case "role":
      return (
        <span className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[10.5px] text-white/70">
          {ROLE_LABELS[raw] ?? raw}
        </span>
      );
    case "badge": {
      const text = typeof raw === "object" && raw ? raw.name : raw;
      return text ? (
        <span className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[10.5px] text-white/60" dir="auto">
          {text}
        </span>
      ) : (
        <span className="text-white/25">—</span>
      );
    }
    default: {
      if (raw === null || raw === undefined || raw === "") return <span className="text-white/25">—</span>;
      const text = typeof raw === "number" ? toFa(raw) : String(raw);
      const full = item?.firstName && column.name === "firstName" ? `${item.firstName} ${item.lastName}` : text;
      return (
        <span className="line-clamp-2 text-[12px] text-white/75" dir="auto">
          {full.length > 70 ? `${full.slice(0, 70)}…` : full}
        </span>
      );
    }
  }
}

/** جزئیات فقط-خواندنی برای سفارش‌ها و پیام‌ها */
function ItemDetails({ resource, item }: { resource: string; item: any }) {
  if (resource === "orders" && item) {
    return (
      <div className="mb-5 space-y-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-[11.5px] leading-[2] text-white/60">
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <span>شماره: <b className="text-white">{item.number}</b></span>
          <span>خریدار: <b className="text-white">{item.fullName}</b></span>
          <span dir="ltr">{item.phone}</span>
          <span>{PAYMENT_LABELS[item.payment] ?? item.payment}</span>
          <span>{formatDateTime(item.createdAt)}</span>
        </div>
        <p>
          آدرس: {item.province} — {item.city} — {item.address}
          {item.postalCode ? ` (کدپستی ${toFa(item.postalCode)})` : ""}
        </p>
        {item.note && <p>یادداشت خریدار: {item.note}</p>}
        <ul className="divide-y divide-white/[0.06] border-t border-white/[0.06] pt-2">
          {(item.items ?? []).map((line: any) => (
            <li key={line.id} className="flex items-center justify-between gap-3 py-1.5">
              <span className="text-white/75">{line.name}</span>
              <span className="text-white/45">
                {toFa(line.quantity)} × {formatPrice(line.price)}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-white/[0.06] pt-2 text-[12.5px]">
          <span>مبلغ کل</span>
          <b className="text-gold-200">{formatPrice(item.total)} تومان</b>
        </div>
      </div>
    );
  }

  if (resource === "messages" && item) {
    return (
      <div className="mb-5 space-y-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-[11.5px] leading-[2.1] text-white/60">
        <div className="flex flex-wrap gap-x-6">
          <span>نام: <b className="text-white">{item.name}</b></span>
          <span dir="ltr">{item.phone}</span>
          {item.email && <span dir="ltr">{item.email}</span>}
          <span>{formatDateTime(item.createdAt)}</span>
        </div>
        {item.subject && <p>موضوع: {item.subject}</p>}
        <p className="whitespace-pre-wrap text-white/75">{item.message}</p>
      </div>
    );
  }

  return null;
}

export function ResourceManager({
  resource,
  categories = [],
}: {
  resource: string;
  categories?: CategoryOption[];
}) {
  const ui = RESOURCE_UI[resource];
  const { toast } = useToast();

  const [items, setItems] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    ui?.filters?.forEach((f) => {
      init[f.name] = f.options[0]?.value ?? "";
    });
    return init;
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState<FormState>({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ page: String(page), perPage: "20" });
      if (q.trim()) params.set("q", q.trim());
      Object.entries(filters).forEach(([k, v]) => {
        if (v) params.set(k, v);
      });
      const res = await fetch(`/api/admin/${resource}?${params.toString()}`, { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "دریافت اطلاعات انجام نشد");
        setItems([]);
        return;
      }
      setItems(data.items ?? []);
      setTotal(data.total ?? 0);
      setPages(data.pages ?? 1);
    } catch {
      setError("ارتباط با سرور برقرار نشد");
    } finally {
      setLoading(false);
    }
  }, [resource, page, q, filters]);

  useEffect(() => {
    const t = setTimeout(load, q ? 350 : 0);
    return () => clearTimeout(t);
  }, [load, q]);

  const categoryOptions = useMemo(
    () => categories.map((c) => ({ value: c.id, label: c.parentName ? `${c.parentName} › ${c.name}` : c.name })),
    [categories]
  );

  if (!ui) return null;

  function openCreate() {
    setEditing(null);
    setForm({ ...ui.defaults });
    setFormError(null);
    setOpen(true);
  }

  async function openEdit(row: any) {
    setEditing(row);
    setForm(toForm(resource, row, ui.defaults));
    setFormError(null);
    setOpen(true);
    // برای دریافت روابط (تصاویر و مشخصات) رکورد کامل را می‌گیریم
    try {
      const res = await fetch(`/api/admin/${resource}/${row.id}`, { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.item) {
        setEditing(data.item);
        setForm(toForm(resource, data.item, ui.defaults));
      }
    } catch {
      /* از داده لیست استفاده می‌کنیم */
    }
  }

  async function save() {
    setSaving(true);
    setFormError(null);
    try {
      const url = editing ? `/api/admin/${resource}/${editing.id}` : `/api/admin/${resource}`;
      const res = await fetch(url, {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error ?? "ذخیره انجام نشد");
        toast(data.error ?? "ذخیره انجام نشد", "error");
        return;
      }
      toast(editing ? "تغییرات ذخیره شد" : `${ui.singular} جدید ثبت شد`, "success");
      setOpen(false);
      setEditing(null);
      load();
    } catch {
      setFormError("ارتباط با سرور برقرار نشد");
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    try {
      const res = await fetch(`/api/admin/${resource}/${id}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast(data.error ?? "حذف انجام نشد", "error");
        return;
      }
      toast("رکورد حذف شد", "success");
      setConfirmId(null);
      load();
    } catch {
      toast("ارتباط با سرور برقرار نشد", "error");
    }
  }

  const set = (name: string, value: any) => setForm((prev) => ({ ...prev, [name]: value }));

  function renderField(field: Field) {
    if (field.showIf) {
      const current = form[field.showIf.field];
      if (current !== field.showIf.equals) return null;
    }

    const value = form[field.name];
    const common = "field";

    let control: React.ReactNode;
    switch (field.type) {
      case "switch":
        control = <Switch checked={Boolean(value)} onChange={(v) => set(field.name, v)} label={field.label} />;
        break;
      case "textarea":
      case "html":
        control = (
          <textarea
            value={value ?? ""}
            rows={field.type === "html" ? 10 : field.rows ?? 3}
            onChange={(e) => set(field.name, e.target.value)}
            placeholder={field.placeholder ?? (field.type === "html" ? "<p>متن با تگ‌های HTML…</p>" : "")}
            className={cn(common, "resize-y", field.type === "html" && "font-mono text-[11.5px]")}
            dir={field.type === "html" ? "ltr" : "rtl"}
          />
        );
        break;
      case "select": {
        const options =
          field.optionsFrom === "categories"
            ? [{ value: "", label: "— بدون دسته —" }, ...categoryOptions]
            : field.optionsFrom === "icons"
              ? [{ value: "", label: "— پیش‌فرض —" }, ...ICON_OPTIONS]
              : field.options ?? [];
        control = (
          <select
            value={value ?? ""}
            onChange={(e) => set(field.name, e.target.value)}
            className={common}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value} className="bg-ink-900">
                {o.label}
              </option>
            ))}
          </select>
        );
        break;
      }
      case "image":
        control = <ImageInput value={value ?? ""} onChange={(v) => set(field.name, v)} />;
        break;
      case "file":
        control = (
          <ImageInput
            isFile
            accept="application/pdf"
            value={value ?? ""}
            onChange={(v) => set(field.name, v)}
          />
        );
        break;
      case "tags":
        control = (
          <TagsInput
            value={Array.isArray(value) ? value : []}
            onChange={(v) => set(field.name, v)}
            withUpload={field.name === "gallery"}
          />
        );
        break;
      case "images":
        control = (
          <ImagesInput
            value={(Array.isArray(value) ? value : []) as ImageRow[]}
            onChange={(v) => set(field.name, v)}
          />
        );
        break;
      case "specs":
        control = (
          <SpecsInput
            value={(Array.isArray(value) ? value : []) as SpecRow[]}
            onChange={(v) => set(field.name, v)}
          />
        );
        break;
      case "number":
        control = (
          <input
            type="number"
            value={value ?? ""}
            onChange={(e) => set(field.name, e.target.value)}
            dir="ltr"
            className={cn(common, "text-left")}
            placeholder={field.placeholder}
          />
        );
        break;
      case "date":
        control = (
          <input
            type="date"
            value={value ?? ""}
            onChange={(e) => set(field.name, e.target.value)}
            dir="ltr"
            className={cn(common, "text-left")}
          />
        );
        break;
      case "password":
        control = (
          <input
            type="password"
            value={value ?? ""}
            onChange={(e) => set(field.name, e.target.value)}
            dir="ltr"
            autoComplete="new-password"
            className={cn(common, "text-left")}
          />
        );
        break;
      default:
        control = (
          <input
            value={value ?? ""}
            onChange={(e) => set(field.name, e.target.value)}
            dir={field.ltr ? "ltr" : "rtl"}
            placeholder={field.placeholder}
            className={cn(common, field.ltr && "text-left")}
          />
        );
    }

    return (
      <div key={field.name} className={cn(field.full || field.type === "switch" ? "sm:col-span-2" : "")}>
        {field.type !== "switch" && (
          <label className="field-label">
            {field.label}
            {field.required && <span className="text-gold-300"> *</span>}
          </label>
        )}
        {control}
        {field.hint && <p className="mt-1.5 text-[10.5px] text-white/35">{field.hint}</p>}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="glass rounded-[1.4rem] p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[13rem] flex-1">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
            <input
              value={q}
              onChange={(e) => {
                setPage(1);
                setQ(e.target.value);
              }}
              placeholder={`جست‌وجو در ${ui.title}…`}
              className="field pr-10"
            />
          </div>

          {ui.filters?.map((f) => (
            <select
              key={f.name}
              value={filters[f.name] ?? ""}
              onChange={(e) => {
                setPage(1);
                setFilters((prev) => ({ ...prev, [f.name]: e.target.value }));
              }}
              className="field w-auto min-w-[9rem]"
              aria-label={f.label}
            >
              {f.options.map((o) => (
                <option key={o.value} value={o.value} className="bg-ink-900">
                  {o.label}
                </option>
              ))}
            </select>
          ))}

          <button
            type="button"
            onClick={() => load()}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5 text-[11.5px] font-bold text-white/60 transition hover:text-gold-200"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} />
            بازخوانی
          </button>

          {ui.canCreate !== false && (
            <button type="button" onClick={openCreate} className="btn-primary shrink-0">
              <Plus className="h-4 w-4" />
              {ui.singular} جدید
            </button>
          )}
        </div>

        {ui.description && (
          <p className="mt-3 text-[11px] leading-[2] text-white/40">{ui.description}</p>
        )}
      </div>

      <div className="glass overflow-hidden rounded-[1.4rem]">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full min-w-[46rem] text-right">
            <thead>
              <tr className="border-b border-white/[0.07] text-[10.5px] text-white/40">
                {ui.columns.map((c) => (
                  <th key={c.name} className="px-4 py-3 font-bold" style={{ width: c.width }}>
                    {c.label}
                  </th>
                ))}
                <th className="px-4 py-3 font-bold">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {loading && items.length === 0 && (
                <tr>
                  <td colSpan={ui.columns.length + 1} className="px-4 py-14 text-center text-white/40">
                    <Loader2 className="mx-auto h-5 w-5 animate-spin" />
                  </td>
                </tr>
              )}

              {!loading && error && (
                <tr>
                  <td colSpan={ui.columns.length + 1} className="px-4 py-14 text-center">
                    <span className="inline-flex items-center gap-2 text-[12px] text-rose-200">
                      <AlertTriangle className="h-4 w-4" />
                      {error}
                    </span>
                  </td>
                </tr>
              )}

              {!loading && !error && items.length === 0 && (
                <tr>
                  <td colSpan={ui.columns.length + 1} className="px-4 py-14 text-center text-[12px] text-white/40">
                    رکوردی یافت نشد
                  </td>
                </tr>
              )}

              {items.map((row) => (
                <tr key={row.id} className="border-b border-white/[0.04] transition hover:bg-white/[0.03]">
                  {ui.columns.map((c) => (
                    <td key={c.name} className="px-4 py-3 align-middle">
                      <Cell column={c} item={row} />
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(row)}
                        className="rounded-xl border border-white/10 bg-white/[0.05] p-2 text-white/60 transition hover:border-gold-400/40 hover:text-gold-200"
                        aria-label="ویرایش"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      {ui.canDelete !== false && (
                        <button
                          type="button"
                          onClick={() => setConfirmId(row.id)}
                          className="rounded-xl border border-rose-400/25 bg-rose-400/10 p-2 text-rose-200 transition hover:bg-rose-400/20"
                          aria-label="حذف"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] px-4 py-3 text-[11px] text-white/40">
          <span>مجموع: {toFa(total)} رکورد</span>
          {pages > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-white/10 px-3 py-1.5 transition hover:text-gold-200 disabled:opacity-30"
              >
                قبلی
              </button>
              <span>
                صفحه {toFa(page)} از {toFa(pages)}
              </span>
              <button
                type="button"
                disabled={page >= pages}
                onClick={() => setPage((p) => Math.min(pages, p + 1))}
                className="rounded-lg border border-white/10 px-3 py-1.5 transition hover:text-gold-200 disabled:opacity-30"
              >
                بعدی
              </button>
            </div>
          )}
        </div>
      </div>

      {/* کشوی فرم */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[95] flex justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="بستن"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-ink-950/80 backdrop-blur-lg"
            />
            <motion.aside
              className="glass-strong relative h-full w-full max-w-2xl overflow-y-auto no-scrollbar"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/10 bg-ink-950/70 px-6 py-4 backdrop-blur-xl">
                <h2 className="text-[14px] font-black text-white">
                  {editing ? `ویرایش ${ui.singular}` : `${ui.singular} جدید`}
                </h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-white/60 transition hover:text-gold-200"
                  aria-label="بستن فرم"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  save();
                }}
                className="px-6 py-6"
              >
                {editing && <ItemDetails resource={resource} item={editing} />}

                <div className="grid gap-4 sm:grid-cols-2">{ui.fields.map(renderField)}</div>

                {formError && <p className="field-error mt-4">{formError}</p>}

                <div className="sticky bottom-0 mt-7 flex items-center gap-3 border-t border-white/10 bg-ink-950/70 py-4 backdrop-blur-xl">
                  <button type="submit" disabled={saving} className="btn-primary">
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                    {saving ? "در حال ذخیره…" : "ذخیره"}
                  </button>
                  <button type="button" onClick={() => setOpen(false)} className="btn-glass">
                    انصراف
                  </button>
                </div>
              </form>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* تایید حذف */}
      <AnimatePresence>
        {confirmId && (
          <motion.div
            className="fixed inset-0 z-[96] grid place-items-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="بستن"
              onClick={() => setConfirmId(null)}
              className="absolute inset-0 bg-ink-950/85 backdrop-blur-lg"
            />
            <motion.div
              className="glass-strong relative w-full max-w-sm rounded-[1.4rem] p-6 text-center"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
            >
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-rose-400/30 bg-rose-400/10 text-rose-200">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-[14px] font-black text-white">حذف این {ui.singular}؟</h3>
              <p className="mt-2 text-[11.5px] leading-[2] text-white/45">
                این عملیات قابل بازگشت نیست.
              </p>
              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => remove(confirmId)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-rose-400/30 bg-rose-400/15 px-4 py-2.5 text-[12px] font-bold text-rose-100 transition hover:bg-rose-400/25"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  حذف کن
                </button>
                <button type="button" onClick={() => setConfirmId(null)} className="btn-glass">
                  انصراف
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
