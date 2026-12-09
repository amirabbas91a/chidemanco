import type { Metadata } from "next";
import { getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { CheckoutForm } from "@/components/cart/CheckoutForm";
import { getCurrentUser } from "@/lib/auth";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t("page.checkout.title") || undefined,
    description: t("page.checkout.description") || undefined,
    alternates: { canonical: "/checkout" },
    robots: { index: false, follow: false },
  };
}

export default async function CheckoutPage() {
  const [user, t] = await Promise.all([getCurrentUser().catch(() => null), getT()]);
  const txt = pick(t, "page.checkout.");

  return (
    <>
      <PageHero
        eyebrow={txt.eyebrow}
        title={txt.title}
        description={txt.description}
        crumbs={[
          { title: t("page.shop.crumb"), href: "/shop" },
          { title: t("page.cart.crumb"), href: "/cart" },
          { title: txt.crumb },
        ]}
      />

      <section className="pb-16">
        <div className="container-luxe">
          <CheckoutForm
            defaults={{
              fullName: user?.fullName ?? "",
              phone: user?.phone ?? "",
              email: user?.email ?? "",
            }}
          />
        </div>
      </section>
    </>
  );
}
