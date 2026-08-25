import restaurantConfig from "../data/restaurantConfig";
import useReveal from "../hooks/useReveal";

export default function Story() {
  const ref = useReveal();

  return (
    <section id="story" ref={ref} className="bg-cream-50 py-24 sm:py-32 overflow-hidden">
      <div className="container-px grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Text */}
        <div className="lg:col-span-6 lg:pr-8" data-reveal>
          <p className="eyebrow mb-5">Our Story</p>
          <h2 className="font-display text-4xl sm:text-5xl text-espresso-900 leading-[1.05] mb-6">
            More than
            <br />a meal.
          </h2>
          <div className="space-y-4 text-espresso-700/85 leading-relaxed max-w-md">
            <p>
              Ember & Plate began with a simple idea: that the food of home deserves
              the same care as fine dining, without losing what makes it feel like home.
            </p>
            <p>
              Every dish on our table starts at the market, not the freezer.
              Our kitchen builds flavour the slow way — over open flame, in
              cast iron, with recipes passed down and then quietly refined.
            </p>
            <p>
              The room was designed the same way: warm, unhurried, built for
              long dinners and longer conversations.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 max-w-md border-t border-cream-200 pt-8">
            {restaurantConfig.stats.map((stat, i) => (
              <div key={stat.label} data-reveal data-reveal-delay={200 + i * 100}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl sm:text-4xl text-ember-600 animate-countIn">{stat.value}</dd>
                <dd className="mt-1 text-xs text-espresso-700/60 leading-snug">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Image composition */}
        <div className="lg:col-span-6 relative" data-reveal data-reveal-delay="150">
          <div className="relative aspect-[4/5] sm:aspect-[5/5.5] rounded-2xl overflow-hidden bg-cream-200 shadow-soft">
            <img
              src={restaurantConfig.images.story}
              alt="Ember & Plate dining room bathed in warm light"
              loading="lazy"
              className="w-full h-full object-cover"
              onError={(e) => (e.currentTarget.style.opacity = "0")}
            />
          </div>
          <div className="hidden sm:block absolute -bottom-8 -left-8 w-40 lg:w-48 aspect-[4/5] rounded-2xl overflow-hidden border-4 border-cream-50 shadow-soft bg-cream-200">
            <img
              src={restaurantConfig.images.storySecondary}
              alt="Chef finishing a plate in the Ember & Plate kitchen"
              loading="lazy"
              className="w-full h-full object-cover"
              onError={(e) => (e.currentTarget.style.opacity = "0")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
