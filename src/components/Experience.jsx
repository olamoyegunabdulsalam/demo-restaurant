import { Flame, Users, HeartHandshake } from "lucide-react";
import restaurantConfig from "../data/restaurantConfig";
import useReveal from "../hooks/useReveal";

const ICONS = [Flame, Users, HeartHandshake];

export default function Experience() {
  const ref = useReveal();

  return (
    <section ref={ref} className="bg-cream-100 py-24 sm:py-32 border-y border-cream-200">
      <div className="container-px">
        <div className="max-w-lg mb-14" data-reveal>
          <p className="eyebrow mb-4">The Experience</p>
          <h2 className="font-display text-4xl sm:text-5xl text-espresso-900 leading-tight">
            Why people come back.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
          {restaurantConfig.experience.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={item.title}
                data-reveal
                data-reveal-delay={i * 120}
                className="group p-6 rounded-2xl bg-cream-50 border border-cream-200/80 hover:border-ember-500/30 hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-full bg-ember-500/10 border border-ember-500/25 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="w-5 h-5 text-ember-600" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-xl text-espresso-900 mb-2">{item.title}</h3>
                <p className="text-sm text-espresso-700/70 leading-relaxed max-w-xs">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
