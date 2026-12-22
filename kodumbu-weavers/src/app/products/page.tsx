import type { Metadata } from "next";
import Link from "next/link";
import { LoomImage } from "@/components/loom-image";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore cotton sarees, dhotis, stoles, and home textiles woven by the Kodumbu cooperative.",
};

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });

  const categories = Array.from(new Set(products.map((product) => product.category)));

  return (
    <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
      <p className="text-sm font-medium text-deep">The collection</p>
      <h1 className="editorial-title font-display mt-4 text-5xl font-semibold sm:text-6xl">
        Cloth made to be used
      </h1>
      <p className="prose-limited mt-5 text-lg leading-8 text-muted">
        Each piece is woven in small batches. Slight variations are part of the handloom process, not a flaw.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <span key={category} className="rounded-full border border-line bg-white/70 px-4 py-2 text-sm text-muted">
            {category}
          </span>
        ))}
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.slug}`} className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-mist/60">
              <LoomImage
                src={product.imageUrl ?? "/images/hero-loom.svg"}
                alt={product.title}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-deep">{product.category}</p>
                <h2 className="font-display mt-1 text-xl font-semibold">{product.title}</h2>
              </div>
              <span className="mt-1 text-sm text-muted">{product.price}</span>
            </div>
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-line p-12 text-center text-muted">
          No pieces are published yet. Check back after the next weaving batch.
        </div>
      ) : null}
    </div>
  );
}
