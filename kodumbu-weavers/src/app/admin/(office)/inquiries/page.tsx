import { deleteInquiryAction, markInquiryReadAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <h1 className="font-display text-4xl font-semibold">Messages</h1>
      <p className="mt-2 text-muted">Enquiries sent from the contact form on the public website.</p>

      <div className="mt-8 space-y-4">
        {inquiries.map((inquiry) => (
          <article
            key={inquiry.id}
            className={`rounded-3xl border p-6 ${inquiry.isRead ? "border-line bg-white/60" : "border-deep/40 bg-mist/45"}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-semibold">{inquiry.name}</h2>
                <p className="mt-1 text-sm text-muted">
                  {inquiry.email}
                  {inquiry.phone ? ` · ${inquiry.phone}` : ""}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {inquiry.createdAt.toLocaleString("en-IN")}
                  {inquiry.isRead ? "" : " · Unread"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!inquiry.isRead ? (
                  <form action={markInquiryReadAction}>
                    <input type="hidden" name="id" value={inquiry.id} />
                    <button
                      type="submit"
                      className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium hover:border-deep"
                    >
                      Mark read
                    </button>
                  </form>
                ) : null}
                <DeleteButton action={deleteInquiryAction} id={inquiry.id} label="Delete" />
              </div>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-ink/85">{inquiry.message}</p>
          </article>
        ))}
        {inquiries.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-line p-12 text-center text-muted">
            No messages yet.
          </div>
        ) : null}
      </div>
    </div>
  );
}
