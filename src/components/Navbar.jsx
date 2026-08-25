import { useEffect, useState } from "react";
import { Menu as MenuIcon, X, Flame } from "lucide-react";
import restaurantConfig from "../data/restaurantConfig";
import { scrollToId } from "../data/utils";

const LINKS = [
  { id: "menu", label: "Menu" },
  { id: "story", label: "Our Story" },
  { id: "gallery", label: "Gallery" },
  { id: "location", label: "Location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  // Over the dark hero image (not scrolled) text is light; once scrolled the
  // bar becomes a cream surface and text goes dark for contrast.
  const surface = scrolled
    ? "bg-cream-50/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(36,28,21,0.08)]"
    : "bg-gradient-to-b from-espresso-950/55 to-transparent";
  const textMain = scrolled ? "text-espresso-900" : "text-cream-50";
  const textLink = scrolled ? "text-espresso-700/80 hover:text-espresso-900" : "text-cream-100/85 hover:text-cream-50";

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${surface}`}>
      <nav className="container-px flex items-center justify-between h-[76px]">
        <button
          onClick={() => go("top")}
          className={`focus-ring flex items-center gap-2 group ${textMain}`}
          aria-label={`${restaurantConfig.name} — home`}
        >
          <Flame className="w-4 h-4 text-ember-500 transition-transform group-hover:scale-110" strokeWidth={2.4} />
          <span className="font-display text-lg sm:text-xl tracking-wide">
            {restaurantConfig.name}
          </span>
        </button>

        <div className="hidden lg:flex items-center gap-10">
          {LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              className={`focus-ring text-[13px] tracking-wide transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-ember-500 after:transition-all hover:after:w-full ${textLink}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => go("reserve")}
            className="focus-ring hidden sm:inline-flex items-center gap-2 rounded-full bg-ember-500 hover:bg-ember-600 text-cream-50 font-semibold text-[13px] px-5 py-2.5 transition-colors"
          >
            Reserve a Table
          </button>
          <button
            className={`focus-ring lg:hidden p-2 -mr-2 ${textMain}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[76px] bottom-0 bg-cream-50/98 backdrop-blur-sm transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="container-px flex flex-col gap-1 pt-6">
          {LINKS.map((link, i) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
              className={`focus-ring text-left font-display text-3xl py-4 border-b border-cream-200 text-espresso-900 transition-all duration-300 ${
                open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => go("reserve")}
            className="focus-ring mt-8 w-full rounded-full bg-ember-500 text-cream-50 font-semibold text-base py-4"
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </header>
  );
}
