import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LoomImage } from "@/components/loom-image";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type ProductDetailProps = PageProps<"/products/[slug]">;

export async function generateMetadata({ params }: ProductDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  return {
    title: product?.title ?? "Collection piece",
    description: product?.description,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailProps) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug, published: true } });

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8">
      <Link href="/products" className="text-sm text-deep underline underline-offset-4">
        Back to collections
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-lilac/40">
          <LoomImage
            src={product.imageUrl ?? "/images/hero-loom.svg"}
            alt={product.title}
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

        <div className="lg:pt-8">
          <p className="text-sm font-medium text-deep">{product.category}</p>
          <h1 className="editorial-title font-display mt-4 text-4xl font-semibold sm:text-5xl">{product.title}</h1>
          <p className="mt-5 text-2xl font-medium">{product.price}</p>
          <p className="prose-limited mt-6 leading-8 text-muted">{product.description}</p>

          <div className="mt-9 rounded-2xl border border-line bg-canvas/70 p-6">
            <h2 className="font-semibold">About this piece</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
              <li>Woven by a member family of the Kodumbu cooperative.</li>
              <li>Small variations in weave and shade are natural in handloom cloth.</li>
              <li>Ask the society about current stock and bulk orders.</li>
            </ul>
          </div>

          <Link href="/contact" className="mt-7 inline-flex rounded-full bg-deep px-6 py-3.5 text-sm font-semibold text-white">
            Ask about this piece
          </Link>
        </div>
      </div>
    </div>
  );
}
