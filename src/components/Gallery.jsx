import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import restaurantConfig from "../data/restaurantConfig";
import useReveal from "../hooks/useReveal";

export default function Gallery() {
  const ref = useReveal();
  const images = restaurantConfig.gallery;
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((a) => (a + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((a) => (a - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, images.length]);

  return (
    <section id="gallery" ref={ref} className="bg-cream-50 py-24 sm:py-32">
      <div className="container-px">
        <div className="max-w-lg mb-12" data-reveal>
          <p className="eyebrow mb-4">Gallery</p>
          <h2 className="font-display text-4xl sm:text-5xl text-espresso-900 leading-tight">
            A closer look inside.
          </h2>
        </div>

        <div className="columns-2 lg:columns-3 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
          {images.map((img, i) => (
            <button
              key={img.src}
              data-reveal
              data-reveal-delay={(i % 3) * 100}
              onClick={() => setActive(i)}
              className={`focus-ring group relative block w-full break-inside-avoid rounded-xl overflow-hidden bg-cream-200 shadow-card ${
                img.tall ? "aspect-[3/4.4]" : "aspect-[3/3.4]"
              }`}
              aria-label={`Open image: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => (e.currentTarget.style.opacity = "0")}
              />
              <div className="absolute inset-0 bg-espresso-950/0 group-hover:bg-espresso-950/15 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-espresso-950/95 backdrop-blur-sm flex items-center justify-center animate-fadeUp"
          style={{ animationDuration: "0.25s" }}
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <button
            className="focus-ring-dark absolute top-5 right-5 text-cream-50/80 hover:text-cream-50 p-2"
            onClick={() => setActive(null)}
            aria-label="Close gallery"
          >
            <X className="w-7 h-7" />
          </button>
          <button
            className="focus-ring-dark absolute left-3 sm:left-6 text-cream-50/70 hover:text-cream-50 p-3"
            onClick={(e) => {
              e.stopPropagation();
              setActive((a) => (a - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <img
            src={images[active].src}
            alt={images[active].alt}
            className="max-h-[80vh] max-w-[85vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="focus-ring-dark absolute right-3 sm:right-6 text-cream-50/70 hover:text-cream-50 p-3"
            onClick={(e) => {
              e.stopPropagation();
              setActive((a) => (a + 1) % images.length);
            }}
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}
    </section>
  );
}
