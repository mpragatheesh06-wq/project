"use server";

import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { compare } from "bcryptjs";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin-auth";
import {
  SESSION_COOKIE,
  createSessionToken,
  sessionCookieOptions,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type AdminActionState = { error?: string; success?: string };

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export async function loginAction(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: "Enter a valid email and password." };
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (!user || !(await compare(parsed.data.password, user.passwordHash))) {
    return { error: "Those credentials do not match an admin account." };
  }

  const store = await cookies();
  store.set(SESSION_COOKIE, createSessionToken(user.id, user.email), sessionCookieOptions);
  redirect("/admin");
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/admin/login");
}

function text(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function bool(value: FormDataEntryValue | null) {
  return value === "on" || value === "true";
}

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/svg+xml"]);

export async function uploadImage(formData: FormData): Promise<string> {
  await requireAdmin();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Choose an image file to upload.");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("Image must be smaller than 5 MB.");
  }
  if (!ALLOWED_MIME.has(file.type)) {
    throw new Error("Upload a JPG, PNG, WebP, GIF, AVIF, or SVG image.");
  }

  const extension = path.extname(file.name).toLowerCase();
  const safeExtension = /^\.[a-z0-9]{1,8}$/.test(extension) ? extension : ".png";
  const filename = `${randomUUID()}${safeExtension}`;
  const directory = path.join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()));
  return `/uploads/${filename}`;
}

function revalidatePublicSite() {
  for (const route of ["/", "/about", "/products", "/craft", "/gallery", "/news", "/contact"]) {
    revalidatePath(route);
  }
}

export async function savePageContentAction(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireAdmin();
  const group = text(formData.get("group"));
  const entries = Array.from(formData.entries()).filter(
    ([key]) => key.startsWith("content:") && !key.startsWith("content:label:"),
  );

  if (!["Home page", "About page", "Our craft", "Site settings"].includes(group)) {
    return { error: "Unknown content section." };
  }

  for (const [field, value] of entries) {
    const key = field.slice("content:".length);
    const label = text(formData.get(`content:label:${key}`)) || key;
    await prisma.siteContent.upsert({
      where: { key },
      update: { value: typeof value === "string" ? value : "", label, groupName: group },
      create: { key, value: typeof value === "string" ? value : "", label, groupName: group },
    });
  }

  revalidatePublicSite();
  return { success: "Page details saved." };
}

export async function saveContactAction(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireAdmin();
  const keys = ["address", "phone", "email", "hours"];
  for (const key of keys) {
    const value = text(formData.get(`contact:${key}:value`));
    const href = text(formData.get(`contact:${key}:href`)) || null;
    await prisma.contactDetail.upsert({
      where: { key },
      update: { value, href },
      create: { key, label: key[0].toUpperCase() + key.slice(1), value, href },
    });
  }

  revalidatePublicSite();
  return { success: "Contact details saved." };
}

const productSchema = z.object({
  title: z.string().trim().min(2, "Enter a product name."),
  slug: z.string().trim().min(2),
  category: z.string().trim().min(2, "Enter a category."),
  description: z.string().trim().min(10, "Enter a description."),
  price: z.string().trim().min(1, "Enter a price."),
  imageUrl: z.string().trim().optional().default(""),
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export async function saveProductAction(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireAdmin();
  const id = text(formData.get("id"));
  const parsed = productSchema.safeParse({
    title: text(formData.get("title")),
    slug: slugify(text(formData.get("slug")) || text(formData.get("title"))),
    category: text(formData.get("category")),
    description: text(formData.get("description")),
    price: text(formData.get("price")),
    imageUrl: text(formData.get("imageUrl")),
    featured: bool(formData.get("featured")),
    published: bool(formData.get("published")),
    sortOrder: text(formData.get("sortOrder")) || 0,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the product details." };
  }

  const duplicate = await prisma.product.findFirst({
    where: {
      slug: parsed.data.slug,
      ...(id ? { id: { not: Number(id) } } : {}),
    },
  });
  if (duplicate) {
    return { error: "That URL slug is already used. Choose another." };
  }

  const data = { ...parsed.data, imageUrl: parsed.data.imageUrl || null };
  if (id) {
    const existing = await prisma.product.findUnique({ where: { id: Number(id) } });
    if (!existing) return { error: "Product not found." };
    await prisma.product.update({ where: { id: existing.id }, data });
  } else {
    await prisma.product.create({ data });
  }

  revalidatePublicSite();
  redirect("/admin/products?saved=1");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdmin();
  const id = Number(text(formData.get("id")));
  if (Number.isInteger(id) && id > 0) {
    await prisma.product.deleteMany({ where: { id } });
    revalidatePublicSite();
  }
}

const postSchema = z.object({
  title: z.string().trim().min(3, "Enter a headline."),
  slug: z.string().trim().min(2),
  summary: z.string().trim().min(10, "Enter a short summary."),
  body: z.string().trim().min(10, "Enter the update text."),
  imageUrl: z.string().trim().optional().default(""),
  published: z.boolean().optional().default(true),
  publishedAt: z.coerce.date(),
});

export async function savePostAction(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireAdmin();
  const id = text(formData.get("id"));
  const parsed = postSchema.safeParse({
    title: text(formData.get("title")),
    slug: slugify(text(formData.get("slug")) || text(formData.get("title"))),
    summary: text(formData.get("summary")),
    body: text(formData.get("body")),
    imageUrl: text(formData.get("imageUrl")),
    published: bool(formData.get("published")),
    publishedAt: text(formData.get("publishedAt")) || new Date().toISOString(),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the news details." };
  }

  const duplicate = await prisma.newsPost.findFirst({
    where: {
      slug: parsed.data.slug,
      ...(id ? { id: { not: Number(id) } } : {}),
    },
  });
  if (duplicate) {
    return { error: "That URL slug is already used. Choose another." };
  }

  const data = { ...parsed.data, imageUrl: parsed.data.imageUrl || null };
  if (id) {
    const existing = await prisma.newsPost.findUnique({ where: { id: Number(id) } });
    if (!existing) return { error: "Update not found." };
    await prisma.newsPost.update({ where: { id: existing.id }, data });
  } else {
    await prisma.newsPost.create({ data });
  }

  revalidatePublicSite();
  redirect("/admin/news?saved=1");
}

export async function deletePostAction(formData: FormData) {
  await requireAdmin();
  const id = Number(text(formData.get("id")));
  if (Number.isInteger(id) && id > 0) {
    await prisma.newsPost.deleteMany({ where: { id } });
    revalidatePublicSite();
  }
}

export async function saveGalleryAction(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireAdmin();
  const id = text(formData.get("id"));
  const title = text(formData.get("title"));
  const imageUrl = text(formData.get("imageUrl"));
  const caption = text(formData.get("caption"));
  const sortOrder = Number(text(formData.get("sortOrder")) || 0);

  if (title.length < 2 || !imageUrl) {
    return { error: "Add a title and choose or upload an image." };
  }

  const data = { title, imageUrl, caption: caption || null, sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0 };
  if (id) {
    const existing = await prisma.galleryImage.findUnique({ where: { id: Number(id) } });
    if (!existing) return { error: "Image not found." };
    await prisma.galleryImage.update({ where: { id: existing.id }, data });
  } else {
    await prisma.galleryImage.create({ data });
  }

  revalidatePublicSite();
  redirect("/admin/gallery?saved=1");
}

export async function deleteGalleryAction(formData: FormData) {
  await requireAdmin();
  const id = Number(text(formData.get("id")));
  if (Number.isInteger(id) && id > 0) {
    await prisma.galleryImage.deleteMany({ where: { id } });
    revalidatePublicSite();
  }
}

export async function markInquiryReadAction(formData: FormData) {
  await requireAdmin();
  const id = Number(text(formData.get("id")));
  if (Number.isInteger(id) && id > 0) {
    await prisma.inquiry.updateMany({ where: { id }, data: { isRead: true } });
    revalidatePath("/admin/inquiries");
  }
}

export async function deleteInquiryAction(formData: FormData) {
  await requireAdmin();
  const id = Number(text(formData.get("id")));
  if (Number.isInteger(id) && id > 0) {
    await prisma.inquiry.deleteMany({ where: { id } });
    revalidatePath("/admin/inquiries");
  }
}
