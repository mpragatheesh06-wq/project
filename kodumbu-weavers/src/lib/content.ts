import { prisma } from "@/lib/prisma";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Collections" },
  { href: "/craft", label: "Our craft" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
] as const;

export const CONTENT_GROUPS = {
  home: "Home page",
  about: "About page",
  craft: "Our craft",
  site: "Site settings",
} as const;

export type ContentGroup = keyof typeof CONTENT_GROUPS;

export async function getContentGroup(group: ContentGroup) {
  const entries = await prisma.siteContent.findMany({
    where: { groupName: CONTENT_GROUPS[group] },
    orderBy: { key: "asc" },
  });

  return Object.fromEntries(entries.map((entry) => [entry.key, entry.value])) as Record<
    string,
    string
  >;
}

export async function getSiteContent() {
  const [home, about, craft, site] = await Promise.all([
    getContentGroup("home"),
    getContentGroup("about"),
    getContentGroup("craft"),
    getContentGroup("site"),
  ]);

  return { home, about, craft, site };
}

export async function getContactDetails() {
  return prisma.contactDetail.findMany({ orderBy: { id: "asc" } });
}

export async function getSiteSettings() {
  const content = await getContentGroup("site");
  const contacts = await getContactDetails();
  return { content, contacts };
}
