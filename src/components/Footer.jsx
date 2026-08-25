import { Flame } from "lucide-react";
import restaurantConfig from "../data/restaurantConfig";
import { scrollToId } from "../data/utils";

const IconInstagram = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const IconFacebook = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <path d="M15 3h-2a5 5 0 0 0-5 5v3H6v4h2v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3z" />
  </svg>
);
const IconTiktok = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <path d="M14 3v10.5a3.5 3.5 0 1 1-3-3.46" />
    <path d="M14 3c.5 2.5 2.2 4.2 4.5 4.5" />
  </svg>
);

const LINKS = [
  { id: "menu", label: "Menu" },
  { id: "story", label: "Our Story" },
  { id: "gallery", label: "Gallery" },
  { id: "location", label: "Location" },
  { id: "reserve", label: "Reserve" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso-950 border-t border-espresso-800">
      <div className="container-px py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <button onClick={() => scrollToId("top")} className="focus-ring-dark flex items-center gap-2 mb-4">
              <Flame className="w-4 h-4 text-ember-500" strokeWidth={2.4} />
              <span className="font-display text-lg text-cream-50">{restaurantConfig.name}</span>
            </button>
            <p className="text-sm text-cream-100/50 leading-relaxed max-w-[220px]">
              {restaurantConfig.tagline}
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a href={restaurantConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="focus-ring-dark w-9 h-9 rounded-full border border-espresso-700 flex items-center justify-center text-cream-100/60 hover:text-ember-400 hover:border-ember-500/40 transition-colors">
                <IconInstagram className="w-4 h-4" />
              </a>
              <a href={restaurantConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="focus-ring-dark w-9 h-9 rounded-full border border-espresso-700 flex items-center justify-center text-cream-100/60 hover:text-ember-400 hover:border-ember-500/40 transition-colors">
                <IconFacebook className="w-4 h-4" />
              </a>
              <a href={restaurantConfig.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="focus-ring-dark w-9 h-9 rounded-full border border-espresso-700 flex items-center justify-center text-cream-100/60 hover:text-ember-400 hover:border-ember-500/40 transition-colors">
                <IconTiktok className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-cream-100/35 mb-4">Navigate</p>
            <ul className="space-y-3">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <button onClick={() => scrollToId(l.id)} className="focus-ring-dark text-sm text-cream-100/70 hover:text-cream-50 transition-colors">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-cream-100/35 mb-4">Hours</p>
            <ul className="space-y-3">
              {restaurantConfig.hours.map((h) => (
                <li key={h.days} className="text-sm text-cream-100/70">
                  <span className="block text-cream-50/90">{h.days}</span>
                  {h.time}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-cream-100/35 mb-4">Contact</p>
            <ul className="space-y-3 text-sm text-cream-100/70">
              <li>{restaurantConfig.address}</li>
              <li>
                <a href={restaurantConfig.phoneHref} className="focus-ring-dark hover:text-cream-50 transition-colors">
                  {restaurantConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${restaurantConfig.email}`} className="focus-ring-dark hover:text-cream-50 transition-colors">
                  {restaurantConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-espresso-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream-100/35">
            © {year} {restaurantConfig.name}. All rights reserved.
          </p>
          <button
            onClick={() => scrollToId("reserve")}
            className="focus-ring-dark text-xs text-cream-100/60 hover:text-ember-400 transition-colors"
          >
            Reserve a Table →
          </button>
        </div>
      </div>
    </footer>
  );
}
