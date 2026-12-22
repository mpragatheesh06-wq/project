import Link from "next/link";
import { deleteProductAction, saveProductAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { RecordForm } from "@/components/admin/record-form";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type ProductsPageProps = PageProps<"/admin/products">;

export default async function AdminProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const editId = typeof params.edit === "string" ? Number(params.edit) : null;
  const [products, editing] = await Promise.all([
    prisma.product.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] }),
    editId && Number.isInteger(editId) ? prisma.product.findUnique({ where: { id: editId } }) : null,
  ]);

  const fields = [
    { name: "title", label: "Name", value: editing?.title, placeholder: "Morning Mist Cotton Saree" },
    { name: "slug", label: "URL slug", value: editing?.slug, placeholder: "morning-mist-cotton-saree" },
    { name: "category", label: "Category", value: editing?.category, placeholder: "Sarees" },
    { name: "price", label: "Price", value: editing?.price, placeholder: "₹2,450" },
    { name: "description", label: "Description", kind: "textarea" as const, value: editing?.description },
    { name: "sortOrder", label: "Display order", kind: "number" as const, value: editing?.sortOrder ?? products.length + 1 },
    { name: "featured", label: "Show on the home page", kind: "checkbox" as const, value: editing?.featured },
    { name: "published", label: "Published", kind: "checkbox" as const, value: editing?.published ?? true },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-4xl font-semibold">Products</h1>
        <p className="mt-2 text-muted">Add, edit, and publish the pieces shown in the collections.</p>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1fr_1.1fr]">
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-semibold">Catalogue</h2>
          {products.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-white/70 p-4"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold">{product.title}</p>
                <p className="mt-1 text-xs text-muted">
                  {product.category} · {product.price} · {product.published ? "Published" : "Draft"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={`/admin/products?edit=${product.id}`}
                  className="rounded-full border border-line px-3 py-1.5 text-xs font-medium hover:border-deep"
                >
                  Edit
                </Link>
                <DeleteButton action={deleteProductAction} id={product.id} label="Delete" />
              </div>
            </div>
          ))}
          {products.length === 0 ? <p className="text-sm text-muted">No products yet.</p> : null}
        </div>

        <div className="rounded-3xl border border-line bg-white/55 p-6 sm:p-8">
          <RecordForm
            action={saveProductAction}
            title={editing ? `Edit ${editing.title}` : "Add a product"}
            id={editing?.id}
            fields={fields}
            imageDefault={editing?.imageUrl}
            submitLabel={editing ? "Save product" : "Add product"}
          />
        </div>
      </div>
    </div>
  );
}
