import type { Metadata } from "next";
import { LoomImage } from "@/components/loom-image";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look inside the looms, hands, and shared spaces of the Kodumbu Weavers Cooperative Society.",
};

export default async function GalleryPage() {
  const images = await prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });

  return (
    <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
      <p className="text-sm font-medium text-deep">Gallery</p>
      <h1 className="editorial-title font-display mt-4 text-5xl font-semibold sm:text-6xl">
        Inside the cooperative
      </h1>
      <p className="prose-limited mt-5 text-lg leading-8 text-muted">
        Moments from the loom: preparation, weaving, finishing, and the people who keep the work going.
      </p>

      <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {images.map((image) => (
          <figure key={image.id} className="mb-6 break-inside-avoid">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-mist/50">
              <LoomImage src={image.imageUrl} alt={image.title} sizes="(max-width: 640px) 100vw, 33vw" />
            </div>
            <figcaption className="mt-3">
              <p className="font-semibold">{image.title}</p>
              {image.caption ? <p className="mt-1 text-sm text-muted">{image.caption}</p> : null}
            </figcaption>
          </figure>
        ))}
      </div>

      {images.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-line p-12 text-center text-muted">
          No gallery images have been added yet.
        </div>
      ) : null}
    </div>
  );
}
