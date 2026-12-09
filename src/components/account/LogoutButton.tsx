"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, Loader2 } from "lucide-react";
import { useToast } from "@/components/providers/ToastProvider";

export function LogoutButton({ className = "btn-glass w-full" }: { className?: string }) {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  return (
    <button
      onClick={async () => {
        setLoading(true);
        await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
        toast("از حساب خود خارج شدید", "info");
        router.push("/");
        router.refresh();
        setLoading(false);
      }}
      disabled={loading}
      className={className}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
      خروج از حساب
    </button>
  );
}
