import Link from "next/link";
import { deleteGalleryAction, saveGalleryAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { RecordForm } from "@/components/admin/record-form";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type GalleryPageProps = PageProps<"/admin/gallery">;

export default async function AdminGalleryPage({ searchParams }: GalleryPageProps) {
  const params = await searchParams;
  const editId = typeof params.edit === "string" ? Number(params.edit) : null;
  const [images, editing] = await Promise.all([
    prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] }),
    editId && Number.isInteger(editId) ? prisma.galleryImage.findUnique({ where: { id: editId } }) : null,
  ]);

  const fields = [
    { name: "title", label: "Title", value: editing?.title },
    { name: "caption", label: "Caption", value: editing?.caption },
    { name: "sortOrder", label: "Display order", kind: "number" as const, value: editing?.sortOrder ?? images.length + 1 },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-4xl font-semibold">Gallery</h1>
        <p className="mt-2 text-muted">Upload and arrange the photographs shown on the public gallery.</p>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1fr_1.1fr]">
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-semibold">Images</h2>
          {images.map((image) => (
            <div key={image.id} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-white/70 p-4">
              <div className="min-w-0">
                <p className="truncate font-semibold">{image.title}</p>
                <p className="mt-1 truncate text-xs text-muted">{image.imageUrl}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={`/admin/gallery?edit=${image.id}`}
                  className="rounded-full border border-line px-3 py-1.5 text-xs font-medium hover:border-deep"
                >
                  Edit
                </Link>
                <DeleteButton action={deleteGalleryAction} id={image.id} label="Delete" />
              </div>
            </div>
          ))}
          {images.length === 0 ? <p className="text-sm text-muted">No gallery images yet.</p> : null}
        </div>

        <div className="rounded-3xl border border-line bg-white/55 p-6 sm:p-8">
          <RecordForm
            action={saveGalleryAction}
            title={editing ? "Edit image" : "Add an image"}
            id={editing?.id}
            fields={fields}
            imageDefault={editing?.imageUrl}
            submitLabel={editing ? "Save image" : "Add to gallery"}
          />
        </div>
      </div>
    </div>
  );
}
