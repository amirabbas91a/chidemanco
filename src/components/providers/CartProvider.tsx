"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useToast } from "./ToastProvider";

export type CartLine = {
  id: string;
  productId: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image: string | null;
  stock: number;
};

type CartState = {
  items: CartLine[];
  count: number;
  subtotal: number;
  loading: boolean;
  ready: boolean;
  add: (productId: string, quantity?: number) => Promise<void>;
  update: (itemId: string, quantity: number) => Promise<void>;
  remove: (itemId: string) => Promise<void>;
  clear: () => Promise<void>;
  refresh: () => Promise<void>;
  openDrawer: boolean;
  setOpenDrawer: (v: boolean) => void;
};

const CartCtx = createContext<CartState | null>(null);

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart باید داخل CartProvider استفاده شود");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);
  const { toast } = useToast();

  const apply = useCallback((data: unknown) => {
    const payload = data as { items?: CartLine[] } | null;
    setItems(Array.isArray(payload?.items) ? payload!.items! : []);
  }, []);

  const call = useCallback(
    async (method: string, body?: unknown, url = "/api/cart") => {
      setLoading(true);
      try {
        const res = await fetch(url, {
          method,
          headers: body ? { "Content-Type": "application/json" } : undefined,
          body: body ? JSON.stringify(body) : undefined,
          cache: "no-store",
        });
        const data = await res.json().catch(() => null);
        if (!res.ok) {
          toast(data?.error || "خطا در ارتباط با سبد خرید", "error");
          return false;
        }
        apply(data);
        return true;
      } catch {
        toast("ارتباط با سرور برقرار نشد", "error");
        return false;
      } finally {
        setLoading(false);
        setReady(true);
      }
    },
    [apply, toast]
  );

  const refresh = useCallback(async () => {
    await call("GET");
  }, [call]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const add = useCallback(
    async (productId: string, quantity = 1) => {
      const ok = await call("POST", { productId, quantity });
      if (ok) {
        toast("محصول به سبد خرید اضافه شد");
        setOpenDrawer(true);
      }
    },
    [call, toast]
  );

  const update = useCallback(
    async (itemId: string, quantity: number) => {
      await call("PATCH", { itemId, quantity });
    },
    [call]
  );

  const remove = useCallback(
    async (itemId: string) => {
      const ok = await call("DELETE", { itemId });
      if (ok) toast("محصول از سبد خرید حذف شد", "info");
    },
    [call, toast]
  );

  const clear = useCallback(async () => {
    await call("DELETE", { clear: true });
  }, [call]);

  const value = useMemo<CartState>(() => {
    const count = items.reduce((s, i) => s + i.quantity, 0);
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    return {
      items, count, subtotal, loading, ready,
      add, update, remove, clear, refresh,
      openDrawer, setOpenDrawer,
    };
  }, [items, loading, ready, add, update, remove, clear, refresh, openDrawer]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
