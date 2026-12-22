import { ContactForm } from "./contact-form";
import { getContactDetails } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function AdminContactPage() {
  const contacts = await getContactDetails();

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-4xl font-semibold">Contact details</h1>
      <p className="mt-2 text-muted">
        These details appear in the footer, on the contact page, and in the visitor enquiry form.
      </p>
      <div className="mt-8 rounded-3xl border border-line bg-white/55 p-6 sm:p-8">
        <ContactForm contacts={contacts} />
      </div>
      <p className="mt-5 text-sm text-muted">
        To change the society name, tagline, or footer note, use{" "}
        <a href="/admin/content?group=Site+settings" className="text-deep underline">
          Site settings
        </a>
        .
      </p>
    </div>
  );
}
