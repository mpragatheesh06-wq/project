import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { getContactDetails } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Kodumbu Weavers Cooperative Society for orders, visits, or enquiries.",
};

export default async function ContactPage() {
  const contacts = await getContactDetails();

  return (
    <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
      <p className="text-sm font-medium text-deep">Contact</p>
      <h1 className="editorial-title font-display mt-4 text-5xl font-semibold sm:text-6xl">
        Write to the society
      </h1>
      <p className="prose-limited mt-5 text-lg leading-8 text-muted">
        For orders, visits, or questions about the cooperative, reach us directly or leave a message below.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-6">
          {contacts.map((contact) => (
            <div key={contact.id} className="rounded-2xl border border-line bg-white/60 p-6">
              <p className="text-sm text-deep">{contact.label}</p>
              <p className="mt-2 text-lg font-medium">
                {contact.href ? (
                  <a href={contact.href} className="hover:underline">
                    {contact.value}
                  </a>
                ) : (
                  contact.value
                )}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-line bg-lilac/35 p-7 sm:p-9">
          <h2 className="font-display text-2xl font-semibold">Send an enquiry</h2>
          <p className="mt-2 text-sm text-muted">Messages are saved for the society admin to read.</p>
          <div className="mt-7">
            <InquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
