import Link from "next/link";
import { ContentForm } from "./content-form";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const groups = ["Home page", "About page", "Our craft", "Site settings"] as const;

type ContentPageProps = PageProps<"/admin/content">;

export default async function AdminContentPage({ searchParams }: ContentPageProps) {
  const params = await searchParams;
  const requested = typeof params.group === "string" ? params.group : "Home page";
  const group = (groups as readonly string[]).includes(requested) ? requested : "Home page";

  const entries = await prisma.siteContent.findMany({
    where: { groupName: group },
    orderBy: { key: "asc" },
    select: { key: true, value: true, label: true, kind: true },
  });

  return (
    <div>
      <h1 className="font-display text-4xl font-semibold">Page content</h1>
      <p className="mt-2 text-muted">
        Edit the words shown on each public page. Save to publish the new details immediately.
      </p>

      <div className="mt-7 flex flex-wrap gap-2">
        {groups.map((item) => (
          <Link
            key={item}
            href={`/admin/content?group=${encodeURIComponent(item)}`}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              item === group ? "bg-deep text-white" : "border border-line bg-white/70 text-muted hover:border-deep"
            }`}
          >
            {item}
          </Link>
        ))}
      </div>

      <div className="mt-8 max-w-3xl rounded-3xl border border-line bg-white/55 p-6 sm:p-8">
        <h2 className="font-display mb-6 text-2xl font-semibold">{group}</h2>
        <ContentForm group={group} entries={entries} />
      </div>
    </div>
  );
}
