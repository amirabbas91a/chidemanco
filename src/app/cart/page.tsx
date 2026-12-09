import type { Metadata } from "next";
import { getT, pick } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { CartView } from "@/components/cart/CartView";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t("page.cart.title") || undefined,
    description: t("page.cart.description") || undefined,
    alternates: { canonical: "/cart" },
    robots: { index: false, follow: false },
  };
}

export default async function CartPage() {
  const t = await getT();
  const txt = pick(t, "page.cart.");

  return (
    <>
      <PageHero
        eyebrow={txt.eyebrow}
        title={txt.title}
        description={txt.description}
        crumbs={[{ title: t("page.shop.crumb"), href: "/shop" }, { title: txt.crumb }]}
      />

      <section className="pb-16">
        <div className="container-luxe">
          <CartView />
        </div>
      </section>
    </>
  );
}
