import Link from "next/link";
import { NAV_LINKS, getContactDetails, getContentGroup } from "@/lib/content";

export async function SiteFooter() {
  const [site, contacts] = await Promise.all([getContentGroup("site"), getContactDetails()]);

  return (
    <footer className="border-t border-line bg-lilac/35">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl font-semibold tracking-tight">
            {site.siteName ?? "Kodumbu Weavers"}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-7 text-muted">
            {site.siteFooterNote ?? "Handloom cloth, made in Kodumbu."}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Navigate</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-deep">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Reach the society</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {contacts.map((contact) => (
              <li key={contact.id}>
                {contact.href ? (
                  <a href={contact.href} className="hover:text-deep">
                    {contact.value}
                  </a>
                ) : (
                  contact.value
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line/70 py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {site.siteName ?? "Kodumbu Weavers Cooperative Society"}. Made with care in Kodumbu.
      </div>
    </footer>
  );
}
