import { useEffect, useState } from "react";
import { UtensilsCrossed, CalendarCheck } from "lucide-react";
import { scrollToId } from "../data/utils";

export default function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="bg-cream-50/95 backdrop-blur-md border-t border-cream-200 flex shadow-[0_-4px_20px_-4px_rgba(36,28,21,0.12)]">
        <button
          onClick={() => scrollToId("menu")}
          className="focus-ring flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium text-espresso-800 border-r border-cream-200"
        >
          <UtensilsCrossed className="w-4 h-4" />
          View Menu
        </button>
        <button
          onClick={() => scrollToId("reserve")}
          className="focus-ring flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold bg-ember-500 text-cream-50"
        >
          <CalendarCheck className="w-4 h-4" />
          Reserve
        </button>
      </div>
    </div>
  );
}
