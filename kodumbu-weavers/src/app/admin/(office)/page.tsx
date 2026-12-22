import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [products, posts, gallery, inquiries, unread, contentCount] = await Promise.all([
    prisma.product.count(),
    prisma.newsPost.count(),
    prisma.galleryImage.count(),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { isRead: false } }),
    prisma.siteContent.count(),
  ]);

  const cards = [
    { href: "/admin/content?group=Home+page", label: "Page content", value: contentCount, note: `${contentCount} editable fields` },
    { href: "/admin/products", label: "Products", value: products, note: "Catalogue pieces" },
    { href: "/admin/news", label: "News & events", value: posts, note: "Published and draft updates" },
    { href: "/admin/gallery", label: "Gallery", value: gallery, note: "Photographs and illustrations" },
    { href: "/admin/inquiries", label: "Messages", value: inquiries, note: `${unread} unread` },
  ];

  return (
    <div>
      <h1 className="font-display text-4xl font-semibold">Overview</h1>
      <p className="mt-2 text-muted">
        Change any detail on the website here. Edits appear on the public pages as soon as you save.
      </p>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-3xl border border-line bg-white/70 p-6 hover:border-deep"
          >
            <p className="text-sm font-medium text-deep">{card.label}</p>
            <p className="font-display mt-3 text-4xl font-semibold">{card.value}</p>
            <p className="mt-2 text-sm text-muted">{card.note}</p>
          </Link>
        ))}
        <Link
          href="/admin/contact"
          className="rounded-3xl border border-line bg-mist/55 p-6 hover:border-deep"
        >
          <p className="text-sm font-medium text-deep">Contact & site name</p>
          <p className="font-display mt-3 text-2xl font-semibold">Edit details</p>
          <p className="mt-2 text-sm text-muted">Address, phone, email, hours, and society name</p>
        </Link>
      </div>
    </div>
  );
}
