export type NavChild = {
  id: string;
  name: string;
  slug: string;
  count?: number;
};

export type NavCategory = {
  id: string;
  name: string;
  slug: string;
  image?: string | null;
  icon?: string | null;
  description?: string | null;
  children: NavChild[];
};

export type ProductCardData = {
  id: string;
  name: string;
  slug: string;
  type: "CATALOG" | "SHOP";
  price: number | null;
  oldPrice: number | null;
  stock: number;
  callForPrice: boolean;
  shortDesc: string | null;
  featured: boolean;
  image: string | null;
  categoryName: string | null;
  categorySlug: string | null;
};
