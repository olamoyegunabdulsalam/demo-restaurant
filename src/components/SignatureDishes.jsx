import restaurantConfig from "../data/restaurantConfig";
import { formatNaira, scrollToId } from "../data/utils";
import useReveal from "../hooks/useReveal";

export default function SignatureDishes() {
  const ref = useReveal();
  const dishes = restaurantConfig.signatureDishes;
  const [feature, ...rest] = dishes;

  return (
    <section id="known-for" ref={ref} className="bg-cream-50 py-24 sm:py-32">
      <div className="container-px">
        <div
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
          data-reveal
        >
          <div>
            <p className="eyebrow mb-4">Signature Plates</p>
            <h2 className="font-display text-4xl sm:text-5xl text-espresso-900 leading-tight max-w-lg">
              What we're known for
            </h2>
          </div>
          <button
            onClick={() => scrollToId("menu")}
            className="focus-ring shrink-0 text-sm text-espresso-700/75 hover:text-ember-600 border-b border-espresso-700/20 hover:border-ember-600 pb-1 transition-colors self-start sm:self-auto"
          >
            View full menu →
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Feature dish — large */}
          <article
            data-reveal
            className="group relative lg:col-span-7 rounded-2xl overflow-hidden bg-cream-200 aspect-[4/5] sm:aspect-[16/11] shadow-card"
          >
            <img
              src={feature.image}
              alt={feature.name}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              onError={(e) => (e.currentTarget.style.opacity = "0")}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/25 to-transparent" />
            <div className="absolute top-5 left-5">
              <span className="text-[11px] tracking-[0.2em] uppercase bg-espresso-950/55 backdrop-blur-sm text-cream-50 px-3 py-1.5 rounded-full border border-cream-100/15">
                {feature.tag}
              </span>
            </div>
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-cream-50">{feature.name}</h3>
                <p className="mt-2 text-sm text-cream-100/80 max-w-sm">{feature.description}</p>
              </div>
              <span className="shrink-0 font-display text-xl sm:text-2xl text-ember-400">
                {formatNaira(feature.price)}
              </span>
            </div>
          </article>

          {/* Two stacked smaller dishes */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6">
            {rest.map((dish, i) => (
              <article
                key={dish.id}
                data-reveal
                data-reveal-delay={i * 120}
                className="group relative rounded-2xl overflow-hidden bg-cream-200 aspect-[4/5] lg:aspect-[16/9] shadow-card"
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={(e) => (e.currentTarget.style.opacity = "0")}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-ember-400 mb-1">{dish.tag}</p>
                    <h3 className="font-display text-lg sm:text-xl text-cream-50 leading-snug">{dish.name}</h3>
                  </div>
                  <span className="shrink-0 font-display text-base text-cream-50">
                    {formatNaira(dish.price)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
