import { useRef, useState } from "preact/hooks";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ResponsiveImage } from "./responsive-image";

/**
 * Generic photo carousel.
 *
 * images: Array<{ src: ReturnType<typeof getResponsiveImage>, alt: string }>
 *
 * Arrows and dots only render when there is more than one image, so a
 * single-image carousel looks and behaves exactly like a plain image.
 */
export function Carousel({ images, className = "" }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  if (!images || images.length === 0) return null;

  const hasMultiple = images.length > 1;

  const goTo = (nextIndex) => {
    setIndex((nextIndex + images.length) % images.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      goTo(index + (delta < 0 ? 1 : -1));
    }
    touchStartX.current = null;
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden group/carousel ${className}`}
      onTouchStart={hasMultiple ? handleTouchStart : undefined}
      onTouchEnd={hasMultiple ? handleTouchEnd : undefined}
    >
      {images.map(({ src, alt }, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-500 ${
            i === index ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <ResponsiveImage images={src} alt={alt} className="w-full h-full" />
        </div>
      ))}

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goTo(index - 1);
            }}
            aria-label="Photo précédente"
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-primary/70 text-white rounded-full p-1.5 opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 transition hover:bg-secondary"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goTo(index + 1);
            }}
            aria-label="Photo suivante"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary/70 text-white rounded-full p-1.5 opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 transition hover:bg-secondary"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(i);
                }}
                aria-label={`Aller à la photo ${i + 1}`}
                className={`w-2 h-2 rounded-full transition ${
                  i === index ? "bg-white scale-125" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
