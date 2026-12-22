"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(150),
  phone: z.string().trim().max(30).optional().default(""),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(3000),
});

export type InquiryFormState = { error?: string; success?: string };

export async function submitInquiry(
  _previous: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  const parsed = inquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the form details." };
  }

  await prisma.inquiry.create({ data: parsed.data });
  revalidatePath("/admin/inquiries");

  return { success: "Message sent. The society will get back to you soon." };
}
