import Image from "next/image";
import type { AssetType } from "@/types/content";

interface VisualisationImageProps {
  src: string;
  mobileSrc?: string;
  alt: string;
  assetType?: AssetType;
  visualisationLabel?: string;
  aspectClassName?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  showBadge?: boolean;
}

export function VisualisationImage({
  src,
  mobileSrc,
  alt,
  assetType = "design-render",
  visualisationLabel = "Interior design visualisation",
  aspectClassName = "aspect-[16/10]",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  showBadge = true,
}: VisualisationImageProps) {
  return (
    <figure className={`group relative overflow-hidden ${className}`}>
      <div className={`relative w-full overflow-hidden bg-[var(--wonder-oat)] ${aspectClassName}`}>
        {mobileSrc ? (
          <>
            <Image
              src={mobileSrc}
              alt={alt}
              fill
              priority={priority}
              sizes="100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02] md:hidden"
            />
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              className="hidden object-cover transition-transform duration-500 group-hover:scale-[1.02] md:block"
            />
          </>
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        )}
      </div>
      {showBadge && assetType === "design-render" && (
        <figcaption className="mt-2 flex items-center gap-2 text-xs font-medium text-[var(--wonder-muted)]">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--wonder-leaf)]"
            aria-hidden="true"
          />
          <span>{visualisationLabel}</span>
        </figcaption>
      )}
    </figure>
  );
}
