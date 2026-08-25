import { useEffect, useState } from "react";
import { MapPin, ChevronDown, CalendarCheck } from "lucide-react";
import restaurantConfig from "../data/restaurantConfig";
import { scrollToId } from "../data/utils";

function isOpenNow() {
  const now = new Date();
  const day = now.getDay(); // 0 sun .. 6 sat
  const hour = now.getHours() + now.getMinutes() / 60;
  const weekend = day === 0 || day === 5 || day === 6;
  const close = weekend ? 23 : 22;
  return hour >= 11 && hour < close;
}

export default function Hero() {
  const open = isOpenNow();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * 0.28);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="top" className="relative min-h-[100svh] flex items-end overflow-hidden bg-espresso-950">
      {/* Background image with subtle parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={restaurantConfig.images.hero}
          alt="Signature plate at Ember & Plate, softly lit dining room in the background"
          className="w-full h-[115%] object-cover scale-105"
          style={{ transform: `translateY(${offset}px)` }}
          loading="eager"
          fetchpriority="high"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/50 to-espresso-950/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/70 via-transparent to-espresso-950/30" />
      </div>

      {/* Floating status pill */}
      <div className="absolute top-[92px] left-5 sm:left-8 lg:left-14 z-10 animate-fadeUp" style={{ animationDelay: "0.5s" }}>
        <div className="flex items-center gap-2 rounded-full bg-espresso-950/55 backdrop-blur-md border border-cream-100/15 px-3.5 py-2">
          <span className="relative flex h-2 w-2">
            <span className={`absolute inline-flex h-full w-full rounded-full ${open ? "bg-ember-400" : "bg-cream-200/40"} animate-emberPulse`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${open ? "bg-ember-400" : "bg-cream-200/40"}`} />
          </span>
          <span className="text-xs text-cream-50/90 tracking-wide">
            {open ? "Open now" : "Closed now"}
          </span>
          <span className="w-px h-3 bg-cream-100/20" />
          <MapPin className="w-3.5 h-3.5 text-cream-100/60" />
          <span className="text-xs text-cream-100/70">Bodija, Ibadan</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-px w-full pb-20 sm:pb-24 lg:pb-28">
        <div className="max-w-3xl">
          <p className="eyebrow-onDark mb-5 animate-fadeUp" style={{ animationDelay: "0.1s" }}>
            {restaurantConfig.eyebrow}
          </p>
          <h1
            className="font-display font-medium leading-[0.98] text-cream-50 text-[13vw] sm:text-6xl lg:text-7xl xl:text-[5.5rem] tracking-tight animate-fadeUp"
            style={{ animationDelay: "0.2s" }}
          >
            A table full
            <br />
            of <span className="italic text-ember-400">stories.</span>
          </h1>
          <p
            className="mt-6 text-base sm:text-lg text-cream-100/85 max-w-md leading-relaxed animate-fadeUp"
            style={{ animationDelay: "0.35s" }}
          >
            Thoughtfully prepared dishes, warm hospitality, and an atmosphere made for good conversations.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4 animate-fadeUp" style={{ animationDelay: "0.5s" }}>
            <button
              onClick={() => scrollToId("menu")}
              className="focus-ring-dark inline-flex items-center justify-center rounded-full bg-cream-50 hover:bg-cream-100 text-espresso-900 font-semibold text-sm px-7 py-4 transition-colors"
            >
              View Our Menu
            </button>
            <button
              onClick={() => scrollToId("reserve")}
              className="focus-ring-dark inline-flex items-center justify-center gap-2 rounded-full border border-cream-100/30 hover:border-cream-100/60 hover:bg-cream-50/10 text-cream-50 font-semibold text-sm px-7 py-4 transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              Reserve a Table
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToId("known-for")}
        aria-label="Scroll to next section"
        className="focus-ring-dark hidden sm:flex absolute bottom-8 right-8 z-10 flex-col items-center gap-2 text-cream-100/55 hover:text-cream-50 transition-colors animate-fadeUp"
        style={{ animationDelay: "0.7s" }}
      >
        <span className="text-[10px] tracking-[0.28em] uppercase [writing-mode:vertical-rl]">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" style={{ animationDuration: "1.8s" }} />
      </button>
    </section>
  );
}
