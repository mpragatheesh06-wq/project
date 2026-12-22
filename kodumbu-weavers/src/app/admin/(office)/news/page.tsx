import Link from "next/link";
import { deletePostAction, savePostAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { RecordForm } from "@/components/admin/record-form";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type NewsPageProps = PageProps<"/admin/news">;

export default async function AdminNewsPage({ searchParams }: NewsPageProps) {
  const params = await searchParams;
  const editId = typeof params.edit === "string" ? Number(params.edit) : null;
  const [posts, editing] = await Promise.all([
    prisma.newsPost.findMany({ orderBy: { publishedAt: "desc" } }),
    editId && Number.isInteger(editId) ? prisma.newsPost.findUnique({ where: { id: editId } }) : null,
  ]);

  const fields = [
    { name: "title", label: "Headline", value: editing?.title },
    { name: "slug", label: "URL slug", value: editing?.slug },
    { name: "summary", label: "Short summary", kind: "textarea" as const, value: editing?.summary },
    { name: "body", label: "Full update", kind: "textarea" as const, value: editing?.body },
    {
      name: "publishedAt",
      label: "Published date",
      kind: "date" as const,
      value: editing ? editing.publishedAt.toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10),
    },
    { name: "published", label: "Published", kind: "checkbox" as const, value: editing?.published ?? true },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-4xl font-semibold">News & events</h1>
        <p className="mt-2 text-muted">Publish announcements and updates from the cooperative.</p>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1fr_1.1fr]">
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-semibold">Updates</h2>
          {posts.map((post) => (
            <div key={post.id} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-white/70 p-4">
              <div className="min-w-0">
                <p className="truncate font-semibold">{post.title}</p>
                <p className="mt-1 text-xs text-muted">
                  {post.publishedAt.toLocaleDateString("en-IN")} · {post.published ? "Published" : "Draft"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={`/admin/news?edit=${post.id}`}
                  className="rounded-full border border-line px-3 py-1.5 text-xs font-medium hover:border-deep"
                >
                  Edit
                </Link>
                <DeleteButton action={deletePostAction} id={post.id} label="Delete" />
              </div>
            </div>
          ))}
          {posts.length === 0 ? <p className="text-sm text-muted">No updates yet.</p> : null}
        </div>

        <div className="rounded-3xl border border-line bg-white/55 p-6 sm:p-8">
          <RecordForm
            action={savePostAction}
            title={editing ? "Edit update" : "Add an update"}
            id={editing?.id}
            fields={fields}
            imageDefault={editing?.imageUrl}
            submitLabel={editing ? "Save update" : "Publish update"}
          />
        </div>
      </div>
    </div>
  );
}
