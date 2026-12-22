import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin-auth";

const adminNav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/content?group=Home+page", label: "Page content" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/news", label: "News & events" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/contact", label: "Contact" },
  { href: "/admin/inquiries", label: "Messages" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();

  return (
    <div className="min-h-screen bg-canvas">
      <div className="mx-auto grid min-h-screen max-w-[1400px] lg:grid-cols-[240px_1fr]">
        <aside className="border-b border-line bg-lilac/35 p-5 lg:border-r lg:border-b-0 lg:p-7">
          <div className="flex items-center justify-between gap-3 lg:block">
            <div>
              <p className="font-display text-xl font-semibold">Content office</p>
              <p className="mt-1 text-xs text-muted">Kodumbu Weavers</p>
            </div>
            <form action={logoutAction} className="lg:hidden">
              <button type="submit" className="rounded-full border border-line bg-white px-3 py-1.5 text-xs">
                Sign out
              </button>
            </form>
          </div>

          <nav aria-label="Admin navigation" className="mt-6 flex gap-2 overflow-x-auto lg:mt-9 lg:flex-col lg:overflow-visible">
            {adminNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="admin-link shrink-0 rounded-full px-4 py-2.5 text-sm font-medium text-ink/80 hover:bg-white lg:text-left"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-8 hidden border-t border-line pt-5 lg:block">
            <p className="text-xs text-muted">Signed in as</p>
            <p className="mt-1 truncate text-sm font-medium">{admin.name}</p>
            <p className="truncate text-xs text-muted">{admin.email}</p>
            <form action={logoutAction} className="mt-5">
              <button
                type="submit"
                className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium hover:border-deep"
              >
                Sign out
              </button>
            </form>
          </div>
        </aside>

        <div className="min-w-0 p-5 sm:p-8 lg:p-10">
          <div className="mb-6 flex items-center justify-between text-sm text-muted">
            <span>Authorised staff area</span>
            <Link href="/" className="text-deep underline underline-offset-4">
              View public website
            </Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
