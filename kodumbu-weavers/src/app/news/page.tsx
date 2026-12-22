import type { Metadata } from "next";
import { LoomImage } from "@/components/loom-image";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "News & events",
  description: "Updates, exhibitions, and community news from the Kodumbu Weavers Cooperative Society.",
};

export default async function NewsPage() {
  const posts = await prisma.newsPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
      <p className="text-sm font-medium text-deep">News & events</p>
      <h1 className="editorial-title font-display mt-4 text-5xl font-semibold sm:text-6xl">
        What is happening
      </h1>
      <p className="prose-limited mt-5 text-lg leading-8 text-muted">
        Announcements from the society, new weaving work, and the moments we share with the wider craft community.
      </p>

      <div className="mt-12 space-y-8">
        {posts.map((post) => (
          <article key={post.id} className="grid gap-6 rounded-3xl border border-line bg-white/55 p-6 sm:grid-cols-[240px_1fr] sm:p-8">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist/50">
              {post.imageUrl ? (
                <LoomImage src={post.imageUrl} alt={post.title} sizes="240px" />
              ) : null}
            </div>
            <div>
              <p className="text-sm text-muted">
                {new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(post.publishedAt)}
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold">{post.title}</h2>
              <p className="mt-3 leading-7 text-muted">{post.body}</p>
            </div>
          </article>
        ))}
      </div>

      {posts.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-line p-12 text-center text-muted">
          No updates have been published yet.
        </div>
      ) : null}
    </div>
  );
}
