"use client";

import { useState } from "react";
import { uploadImage } from "@/app/admin/actions";

type ImageFieldProps = {
  name?: string;
  label?: string;
  defaultValue?: string | null;
};

export function ImageField({ name = "imageUrl", label = "Image", defaultValue = "" }: ImageFieldProps) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [status, setStatus] = useState<string | null>(null);

  async function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus("Uploading…");
    try {
      const formData = new FormData();
      formData.set("file", file);
      const uploadedUrl = await uploadImage(formData);
      setUrl(uploadedUrl);
      setStatus("Image uploaded.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Upload failed.");
    }
  }

  return (
    <div className="space-y-2">
      <span className="block text-sm font-medium">{label}</span>
      <input type="hidden" name={name} value={url} />
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="block w-full max-w-xs rounded-xl border border-line bg-white px-3 py-2 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-mist file:px-3 file:py-1 file:text-sm file:font-medium file:text-deep"
        />
        <input
          type="text"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="Or paste an image path or URL"
          className="min-w-56 flex-1 rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-deep"
        />
      </div>
      {status ? <p className="text-xs text-muted">{status}</p> : null}
      {url ? (
        <div className="relative mt-2 h-36 w-56 overflow-hidden rounded-xl border border-line bg-mist/50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="Selected image preview" className="size-full object-cover" />
        </div>
      ) : null}
    </div>
  );
}
