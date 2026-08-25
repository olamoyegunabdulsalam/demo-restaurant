import restaurantConfig from "../data/restaurantConfig";
import { scrollToId } from "../data/utils";
import useReveal from "../hooks/useReveal";

export default function CTA() {
  const ref = useReveal();

  return (
    <section ref={ref} className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={restaurantConfig.images.cta}
          alt="Warmly lit table setting at Ember & Plate"
          loading="lazy"
          className="w-full h-full object-cover"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
        <div className="absolute inset-0 bg-espresso-950/78" />
      </div>

      <div className="relative container-px text-center" data-reveal>
        <h2 className="font-display text-4xl sm:text-6xl text-cream-50 leading-[1.02] mb-5">
          Come hungry.
          <br />
          Leave happy.
        </h2>
        <p className="text-cream-100/80 mb-10">Your next favourite meal is waiting.</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => scrollToId("menu")}
            className="focus-ring-dark rounded-full bg-cream-50 hover:bg-cream-100 text-espresso-900 font-semibold text-sm px-8 py-4 transition-colors"
          >
            View Menu
          </button>
          <button
            onClick={() => scrollToId("reserve")}
            className="focus-ring-dark rounded-full bg-ember-500 hover:bg-ember-600 text-cream-50 font-semibold text-sm px-8 py-4 transition-colors"
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </section>
  );
}
