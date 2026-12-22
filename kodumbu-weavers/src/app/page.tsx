import Link from "next/link";
import { getSiteContent } from "@/lib/content";
import { prisma } from "@/lib/prisma";
import { LoomImage } from "@/components/loom-image";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ home }, products, posts] = await Promise.all([
    getSiteContent(),
    prisma.product.findMany({
      where: { published: true, featured: true },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      take: 3,
    }),
    prisma.newsPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
    }),
  ]);

  return (
    <>
      <section className="mx-auto max-w-[1180px] px-5 pt-12 pb-20 sm:px-8 sm:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-medium text-deep">{home.homeEyebrow ?? "A weavers' cooperative in Kodumbu"}</p>
            <h1 className="editorial-title font-display mt-5 text-5xl leading-[1.02] font-semibold sm:text-6xl lg:text-7xl">
              {home.homeTitle ?? "Every thread carries a story from Kodumbu"}
            </h1>
            <p className="prose-limited mt-7 text-lg leading-8 text-muted">
              {home.homeIntro ?? "We are a cooperative of handloom weavers preserving the quiet discipline of the loom."}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/products" className="rounded-full bg-deep px-6 py-3.5 text-sm font-semibold text-white hover:bg-ink">
                {home.homePrimaryCta ?? "Explore the collection"}
              </Link>
              <Link href="/craft" className="rounded-full border border-line bg-white/60 px-6 py-3.5 text-sm font-semibold hover:border-deep">
                {home.homeSecondaryCta ?? "Meet the makers"}
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-5 -right-4 size-32 rounded-full bg-blush/70 blur-2xl" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-mist">
              <LoomImage
                src="/images/hero-loom.svg"
                alt="Pastel threads crossing on a Kodumbu handloom"
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />
              <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/70 bg-canvas/90 px-5 py-4 backdrop-blur">
                <p className="font-display text-xl font-semibold">Woven by hand</p>
                <p className="mt-1 text-sm text-muted">Cotton, patience, and the steady rhythm of the loom.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-lilac/35">
        <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-16 sm:px-8 md:grid-cols-3">
          {[
            ["Member families", "35+", "Work shared across four weaving clusters."],
            ["Shared looms", "12", "Pit and frame looms kept in active use."],
            ["Cloth checked", "Every metre", "Inspected before it joins the collection."],
          ].map(([label, value, note]) => (
            <div key={label}>
              <p className="text-sm font-medium text-deep">{label}</p>
              <p className="font-display mt-3 text-4xl font-semibold">{value}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="editorial-title font-display text-4xl font-semibold sm:text-5xl">
              {home.featuredTitle ?? "Woven for living"}
            </h2>
            <p className="mt-3 max-w-xl text-muted">{home.featuredIntro}</p>
          </div>
          <Link href="/products" className="text-sm font-semibold text-deep underline underline-offset-4">
            View all collections
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {products.map((product, index) => (
            <Link key={product.id} href={`/products/${product.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-sage/40">
                <LoomImage
                  src={product.imageUrl ?? "/images/hero-loom.svg"}
                  alt={product.title}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-semibold">{product.title}</h3>
                <span className="text-sm text-muted">{product.price}</span>
              </div>
              <p className="mt-1 text-sm text-deep">{product.category}</p>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{product.description}</p>
              <span className="mt-3 inline-block text-sm font-medium text-deep">Piece {index + 1}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sage/35">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl border border-line bg-mist/70">
            <LoomImage src="/images/loom-detail.svg" alt="A loom waiting for the next weaving session" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div>
            <h2 className="editorial-title font-display text-4xl font-semibold sm:text-5xl">
              {home.craftTitle ?? "One loom, many hands"}
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-8 text-muted">{home.craftIntro}</p>
            <Link href="/craft" className="mt-7 inline-flex rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white">
              See how the cloth is made
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
        <blockquote className="mx-auto max-w-3xl text-center">
          <p className="font-display text-3xl leading-tight font-semibold sm:text-4xl">“{home.quoteText}”</p>
          <footer className="mt-5 text-sm text-muted">— {home.quoteAttribution}</footer>
        </blockquote>
      </section>

      <section className="border-t border-line bg-mist/45">
        <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="editorial-title font-display text-4xl font-semibold sm:text-5xl">
                {home.newsTitle ?? "News from the loom"}
              </h2>
              <p className="mt-3 text-muted">{home.newsIntro}</p>
            </div>
            <Link href="/news" className="text-sm font-semibold text-deep underline underline-offset-4">
              All updates
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <article key={post.id} className="rounded-3xl border border-line bg-canvas/80 p-6">
                <p className="text-sm text-muted">
                  {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(post.publishedAt)}
                </p>
                <h3 className="font-display mt-3 text-xl font-semibold leading-snug">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{post.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
