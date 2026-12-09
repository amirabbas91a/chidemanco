import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser, isAdminRole } from "@/lib/auth";
import { getT } from "@/lib/content";
import { ROLE_LABELS } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { AccountNav } from "@/components/account/AccountNav";
import { LogoutButton } from "@/components/account/LogoutButton";

export default async function AccountLayout({ children }: { children: ReactNode }) {
  const [user, t] = await Promise.all([getCurrentUser().catch(() => null), getT()]);
  if (!user) redirect("/login?next=/account");

  const roleLabel = ROLE_LABELS[user.role] ?? t("page.account.roleFallback");
  const contact = user.phone ?? user.email ?? "";

  return (
    <>
      <PageHero
        eyebrow={t("page.account.eyebrow")}
        title={user.fullName}
        description={[roleLabel, contact].filter(Boolean).join(" — ")}
        crumbs={[{ title: t("page.account.crumb") }]}
      />

      <section className="pb-16">
        <div className="container-luxe">
          <div className="grid gap-6 lg:grid-cols-12">
            <aside className="space-y-3 lg:col-span-3">
              <AccountNav isAdmin={isAdminRole(user.role)} />
              <LogoutButton />
            </aside>
            <div className="lg:col-span-9">{children}</div>
          </div>
        </div>
      </section>
    </>
  );
}
