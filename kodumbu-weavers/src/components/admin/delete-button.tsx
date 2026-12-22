"use client";

export function DeleteButton({
  action,
  id,
  label = "Delete",
}: {
  action: (formData: FormData) => Promise<void>;
  id: number;
  label?: string;
}) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        onClick={(event) => {
          if (!window.confirm(`Delete this ${label.toLowerCase()}?`)) {
            event.preventDefault();
          }
        }}
        className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-red-800 hover:border-red-400"
      >
        {label}
      </button>
    </form>
  );
}
