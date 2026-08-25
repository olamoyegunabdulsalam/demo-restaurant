import { useState } from "react";
import restaurantConfig from "../data/restaurantConfig";
import { formatNaira } from "../data/utils";
import useReveal from "../hooks/useReveal";

export default function Menu() {
  const ref = useReveal([]);
  const categories = restaurantConfig.menuCategories;
  const [activeId, setActiveId] = useState(categories[0].id);
  const active = categories.find((c) => c.id === activeId);

  return (
    <section id="menu" ref={ref} className="bg-cream-100 py-24 sm:py-32">
      <div className="container-px">
        <div className="max-w-lg mb-12" data-reveal>
          <p className="eyebrow mb-4">The Menu</p>
          <h2 className="font-display text-4xl sm:text-5xl text-espresso-900 leading-tight">
            Every dish, made to order.
          </h2>
        </div>

        {/* Category tabs */}
        <div
          className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-10 -mx-5 px-5 sm:mx-0 sm:px-0"
          role="tablist"
          aria-label="Menu categories"
          data-reveal
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeId === cat.id}
              onClick={() => setActiveId(cat.id)}
              className={`focus-ring shrink-0 rounded-full px-5 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 border ${
                activeId === cat.id
                  ? "bg-ember-500 border-ember-500 text-cream-50 shadow-card"
                  : "bg-cream-50 border-cream-200 text-espresso-700/75 hover:border-espresso-500/40 hover:text-espresso-900"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items */}
        <div
          key={activeId}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 animate-fadeUp"
        >
          {active.items.map((item) => (
            <div
              key={item.name}
              className="group flex items-center gap-4 p-3 pr-4 rounded-2xl bg-cream-50 border border-cream-200/70 hover:border-ember-500/30 hover:shadow-card transition-all duration-300"
            >
              <div className="shrink-0 w-20 h-20 rounded-xl overflow-hidden bg-cream-200">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => (e.currentTarget.style.opacity = "0")}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display text-lg text-espresso-900 leading-snug">{item.name}</h3>
                    {item.tag && (
                      <span className="text-[10px] tracking-wide uppercase text-olive-500 border border-olive-500/30 rounded-full px-2 py-0.5 shrink-0">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 font-display text-base text-ember-600">
                    {formatNaira(item.price)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-espresso-700/65 leading-relaxed pr-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
