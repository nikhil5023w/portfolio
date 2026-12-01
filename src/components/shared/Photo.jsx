import Image from "next/image";
import { images } from "@/data/images";
import { cn } from "@/lib/utils";

/**
 * Photo from the image registry, always rendered inside a sized frame
 * (prevents layout shift). The tinted background doubles as a graceful
 * fallback if a remote image ever fails to load.
 *
 * Aspect ratio system: "portrait" 4/5 · "square" 1/1 · "landscape" 4/3 ·
 * "wide" 16/10 · "cinema" 21/9 · "tall" 3/4 · or "fill" to use the parent.
 */
const RATIOS = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/10]",
  cinema: "aspect-[21/9]",
  tall: "aspect-[3/4]",
  fill: "absolute inset-0",
};

export default function Photo({
  name,
  ratio = "landscape",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className,
  imgClassName,
  alt,
  quality,
}) {
  const img = images[name];
  return (
    <div className={cn(ratio !== "fill" && "relative", "overflow-hidden bg-stone", RATIOS[ratio], className)}>
      {img && (
        <Image
          src={img.src}
          alt={alt ?? img.alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={quality}
          className={cn("object-cover", imgClassName)}
        />
      )}
    </div>
  );
}
