"use client";

import { useActionState } from "react";
import { type AdminActionState } from "@/app/admin/actions";
import { ImageField } from "@/components/admin/image-field";
import { SubmitButton } from "@/components/admin/submit-button";

type Field =
  | { name: string; label: string; kind?: "text" | "textarea" | "number" | "date"; value?: string | number | null; placeholder?: string }
  | { name: string; label: string; kind: "checkbox"; value?: boolean };

type RecordFormProps = {
  action: (previous: AdminActionState, formData: FormData) => Promise<AdminActionState>;
  title: string;
  id?: number;
  fields: Field[];
  imageDefault?: string | null;
  submitLabel?: string;
};

const initialState: AdminActionState = {};

export function RecordForm({
  action,
  title,
  id,
  fields,
  imageDefault = "",
  submitLabel = "Save",
}: RecordFormProps) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      {id ? <input type="hidden" name="id" value={id} /> : null}

      {fields.map((field) => {
        if (field.kind === "checkbox") {
          return (
            <label key={field.name} className="flex items-center gap-3 text-sm font-medium">
              <input
                type="checkbox"
                name={field.name}
                defaultChecked={field.value}
                className="size-4 accent-[#496b78]"
              />
              {field.label}
            </label>
          );
        }

        if (field.kind === "textarea") {
          return (
            <label key={field.name} className="block">
              <span className="text-sm font-medium">{field.label}</span>
              <textarea
                name={field.name}
                defaultValue={field.value ?? ""}
                rows={4}
                placeholder={field.placeholder}
                className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm leading-6 outline-none focus:border-deep"
              />
            </label>
          );
        }

        return (
          <label key={field.name} className="block">
            <span className="text-sm font-medium">{field.label}</span>
            <input
              name={field.name}
              type={field.kind ?? "text"}
              defaultValue={field.value ?? ""}
              placeholder={field.placeholder}
              className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-deep"
            />
          </label>
        );
      })}

      <ImageField defaultValue={imageDefault} />

      {state.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      {state.success ? <p className="text-sm text-emerald-800">{state.success}</p> : null}
      <SubmitButton label={submitLabel} />
    </form>
  );
}
