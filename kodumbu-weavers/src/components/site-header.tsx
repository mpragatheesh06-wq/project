import Link from "next/link";
import { NAV_LINKS, getContentGroup } from "@/lib/content";

export async function SiteHeader() {
  const site = await getContentGroup("site");

  return (
    <div className="border-b border-line bg-canvas/92">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-6 px-5 py-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Kodumbu Weavers home">
          <span className="thread-panel grid size-11 place-items-center rounded-full border border-deep/25 bg-mist text-deep">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
              <path d="M4 4v16M9 4v16M15 4v16M20 4v16" stroke="currentColor" strokeWidth="1.2" />
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="font-display block text-[1.15rem] font-semibold tracking-tight">
              {site.siteName ?? "Kodumbu Weavers"}
            </span>
            <span className="block text-[0.72rem] tracking-[0.12em] text-muted uppercase">
              {site.siteTagline ?? "Cooperative Society"}
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="admin-link rounded-full px-3 py-2 text-sm text-ink/75 hover:bg-mist hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-deep px-4 py-2.5 text-sm font-medium text-white sm:inline-block"
          >
            Write to us
          </Link>
          <Link
            href="/admin"
            className="rounded-full border border-line px-4 py-2.5 text-sm font-medium text-muted hover:border-deep hover:text-deep"
          >
            Staff
          </Link>
        </div>
      </div>

      <nav aria-label="Mobile navigation" className="flex gap-1 overflow-x-auto border-t border-line px-4 py-2 lg:hidden">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="shrink-0 rounded-full px-3 py-1.5 text-sm text-muted hover:bg-mist hover:text-ink"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
