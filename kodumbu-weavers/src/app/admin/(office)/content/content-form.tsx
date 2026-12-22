"use client";

import { useActionState } from "react";
import { savePageContentAction, type AdminActionState } from "@/app/admin/actions";
import { SubmitButton } from "@/components/admin/submit-button";

type Entry = { key: string; value: string; label: string; kind: string };

const initialState: AdminActionState = {};

export function ContentForm({ group, entries }: { group: string; entries: Entry[] }) {
  const [state, formAction] = useActionState(savePageContentAction, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="group" value={group} />
      {entries.map((entry) => (
        <div key={entry.key}>
          <input type="hidden" name={`content:label:${entry.key}`} value={entry.label} />
          <label className="block">
            <span className="text-sm font-medium">{entry.label}</span>
            {entry.kind === "textarea" ? (
              <textarea
                name={`content:${entry.key}`}
                defaultValue={entry.value}
                rows={4}
                className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm leading-6 outline-none focus:border-deep"
              />
            ) : (
              <input
                name={`content:${entry.key}`}
                defaultValue={entry.value}
                className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-deep"
              />
            )}
          </label>
        </div>
      ))}

      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      {state.success ? <p className="text-sm text-emerald-800">{state.success}</p> : null}
      <SubmitButton label="Save changes" />
    </form>
  );
}
