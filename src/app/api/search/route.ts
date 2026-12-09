import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toCard } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.trim() ?? "";
  if (q.length < 2) return NextResponse.json({ products: [] });

  try {
    const rows = await prisma.product.findMany({
      where: {
        published: true,
        OR: [
          { name: { contains: q, mode: "insensitive" } },
          { shortDesc: { contains: q, mode: "insensitive" } },
          { code: { contains: q, mode: "insensitive" } },
          { tags: { has: q } },
        ],
      },
      take: 8,
      orderBy: [{ featured: "desc" }, { views: "desc" }],
      select: {
        id: true,
        name: true,
        slug: true,
        type: true,
        price: true,
        oldPrice: true,
        stock: true,
        callForPrice: true,
        shortDesc: true,
        featured: true,
        images: { orderBy: { order: "asc" }, take: 1, select: { url: true } },
        category: { select: { name: true, slug: true } },
      },
    });

    return NextResponse.json({ products: rows.map((r) => toCard(r)) });
  } catch {
    return NextResponse.json({ products: [] });
  }
}
