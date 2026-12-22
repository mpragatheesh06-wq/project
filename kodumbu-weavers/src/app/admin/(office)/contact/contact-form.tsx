"use client";

import { useActionState } from "react";
import { saveContactAction, type AdminActionState } from "@/app/admin/actions";
import { SubmitButton } from "@/components/admin/submit-button";

type Contact = { key: string; label: string; value: string; href: string | null };

const initialState: AdminActionState = {};

export function ContactForm({ contacts }: { contacts: Contact[] }) {
  const [state, formAction] = useActionState(saveContactAction, initialState);

  return (
    <form action={formAction} className="space-y-6">
      {contacts.map((contact) => (
        <div key={contact.key} className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium">{contact.label}</span>
            <input
              name={`contact:${contact.key}:value`}
              defaultValue={contact.value}
              className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-deep"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">{contact.label} link (optional)</span>
            <input
              name={`contact:${contact.key}:href`}
              defaultValue={contact.href ?? ""}
              placeholder="tel:, mailto:, or https://"
              className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-deep"
            />
          </label>
        </div>
      ))}
      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      {state.success ? <p className="text-sm text-emerald-800">{state.success}</p> : null}
      <SubmitButton label="Save contact details" />
    </form>
  );
}
