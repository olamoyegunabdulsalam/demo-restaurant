import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import restaurantConfig from "../data/restaurantConfig";
import useReveal from "../hooks/useReveal";

export default function Location() {
  const ref = useReveal();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${restaurantConfig.mapsQuery}`;

  return (
    <section id="location" ref={ref} className="bg-cream-50 py-24 sm:py-32">
      <div className="container-px grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Info */}
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow mb-4">Find Us</p>
          <h2 className="font-display text-4xl sm:text-5xl text-espresso-900 leading-tight mb-8">
            Come see us.
          </h2>

          <ul className="space-y-6">
            <li className="flex gap-4">
              <MapPin className="w-5 h-5 text-ember-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-espresso-900 font-medium">{restaurantConfig.address}</p>
                <p className="text-sm text-espresso-700/55 mt-0.5">Ibadan, Nigeria</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock className="w-5 h-5 text-ember-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                {restaurantConfig.hours.map((h) => (
                  <p key={h.days} className="text-sm text-espresso-700/80">
                    <span className="text-espresso-900">{h.days}</span> — {h.time}
                  </p>
                ))}
              </div>
            </li>
            <li className="flex gap-4">
              <Phone className="w-5 h-5 text-ember-600 shrink-0 mt-0.5" />
              <a href={restaurantConfig.phoneHref} className="focus-ring text-espresso-900 hover:text-ember-600 transition-colors">
                {restaurantConfig.phone}
              </a>
            </li>
          </ul>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring mt-9 inline-flex items-center gap-2 rounded-full bg-espresso-900 hover:bg-espresso-800 text-cream-50 font-semibold text-sm px-7 py-4 transition-colors"
          >
            <Navigation className="w-4 h-4" />
            Get Directions
          </a>
        </div>

        {/* Map placeholder */}
        <div className="lg:col-span-7" data-reveal data-reveal-delay="150">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring group relative block aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden border border-cream-200 bg-cream-100 shadow-card"
            aria-label="Open location in Google Maps"
          >
            <svg viewBox="0 0 800 560" className="w-full h-full opacity-90" preserveAspectRatio="xMidYMid slice">
              <rect width="800" height="560" fill="#F4ECDD" />
              <g stroke="#D9C7A3" strokeWidth="1.5" opacity="0.8">
                {Array.from({ length: 9 }).map((_, i) => (
                  <line key={`h${i}`} x1="0" y1={i * 70} x2="800" y2={i * 70} />
                ))}
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={`v${i}`} x1={i * 70} y1="0" x2={i * 70} y2="560" />
                ))}
              </g>
              <path d="M0 320 Q 250 260 400 300 T 800 250" stroke="#C7B18A" strokeWidth="10" fill="none" />
              <path d="M150 0 Q 200 250 380 300 T 500 560" stroke="#C7B18A" strokeWidth="10" fill="none" />
              <circle cx="400" cy="300" r="10" fill="#E15A26" />
              <circle cx="400" cy="300" r="20" fill="#E15A26" opacity="0.25" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center bg-espresso-950/0 group-hover:bg-espresso-950/10 transition-colors">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity text-sm text-cream-50 bg-espresso-900/85 backdrop-blur-sm px-4 py-2 rounded-full">
                Open in Google Maps
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
