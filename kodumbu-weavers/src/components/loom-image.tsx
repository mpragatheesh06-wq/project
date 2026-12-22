import Image from "next/image";

type LoomImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function LoomImage({ src, alt, className, sizes, priority = false }: LoomImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
      className={className ?? "object-cover"}
      unoptimized={src.endsWith(".svg")}
      priority={priority}
    />
  );
}
