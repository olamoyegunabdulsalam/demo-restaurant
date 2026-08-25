import { useState } from "react";
import { CalendarCheck, CheckCircle2, Users, Clock } from "lucide-react";
import restaurantConfig from "../data/restaurantConfig";
import { buildReservationMailto } from "../data/utils";
import useReveal from "../hooks/useReveal";

const emptyForm = { name: "", phone: "", guests: "2", date: "", time: "", notes: "" };

export default function Reservation() {
  const ref = useReveal();
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailto = buildReservationMailto(restaurantConfig.email, form);
    window.location.href = mailto;
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-xl bg-espresso-800/60 border border-cream-100/15 focus:border-ember-400 text-cream-50 placeholder:text-cream-100/35 text-sm px-4 py-3.5 outline-none transition-colors";

  return (
    <section id="reserve" ref={ref} className="relative bg-espresso-950 py-24 sm:py-32 overflow-hidden">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-ember-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 w-[420px] h-[420px] rounded-full bg-olive-500/10 blur-[120px]" />

      <div className="relative container-px grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Copy + image */}
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow-onDark mb-4">Reservations</p>
          <h2 className="font-display text-4xl sm:text-5xl text-cream-50 leading-tight mb-5">
            Save your table.
          </h2>
          <p className="text-cream-100/70 leading-relaxed max-w-sm mb-8">
            Tell us when you're coming and how many are joining you — we'll confirm
            by phone or email shortly after. For same-day or large-party bookings,
            call us directly.
          </p>
          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-soft hidden sm:block">
            <img
              src={restaurantConfig.images.reservation}
              alt="Guests enjoying dinner at Ember & Plate"
              loading="lazy"
              className="w-full h-full object-cover"
              onError={(e) => (e.currentTarget.style.opacity = "0")}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/60 to-transparent" />
          </div>
        </div>

        {/* Form */}
        <div
          className="lg:col-span-7 rounded-3xl bg-espresso-900/80 border border-cream-100/10 backdrop-blur-sm p-6 sm:p-10 shadow-soft"
          data-reveal
          data-reveal-delay="150"
        >
          {submitted ? (
            <div className="flex flex-col items-center text-center py-14 animate-fadeUp">
              <CheckCircle2 className="w-12 h-12 text-ember-400 mb-5" strokeWidth={1.5} />
              <h3 className="font-display text-2xl text-cream-50 mb-2">Request sent.</h3>
              <p className="text-cream-100/70 max-w-sm mb-8">
                Thank you, {form.name.split(" ")[0] || "friend"}. We'll confirm your table for{" "}
                {form.guests} {Number(form.guests) === 1 ? "guest" : "guests"} shortly.
                If your email app didn't open, call us directly to confirm.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={restaurantConfig.phoneHref}
                  className="focus-ring-dark rounded-full bg-ember-500 hover:bg-ember-600 text-cream-50 font-semibold text-sm px-6 py-3 transition-colors"
                >
                  Call {restaurantConfig.phone}
                </a>
                <button
                  onClick={() => {
                    setForm(emptyForm);
                    setSubmitted(false);
                  }}
                  className="focus-ring-dark rounded-full border border-cream-100/25 hover:border-cream-100/50 text-cream-50 text-sm px-6 py-3 transition-colors"
                >
                  Book another table
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="sm:col-span-2">
                <label htmlFor="res-name" className="block text-xs tracking-wide uppercase text-cream-100/50 mb-2">
                  Full name
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={update("name")}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="res-phone" className="block text-xs tracking-wide uppercase text-cream-100/50 mb-2">
                  Phone number
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  required
                  placeholder="080X XXX XXXX"
                  value={form.phone}
                  onChange={update("phone")}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="res-guests" className="block text-xs tracking-wide uppercase text-cream-100/50 mb-2">
                  <Users className="inline w-3.5 h-3.5 mb-0.5 mr-1" />
                  Party size
                </label>
                <select id="res-guests" value={form.guests} onChange={update("guests")} className={inputClass}>
                  {restaurantConfig.reservation.partySizes.map((g) => (
                    <option key={g} value={g} className="bg-espresso-900">
                      {g} {g === "1" ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="res-date" className="block text-xs tracking-wide uppercase text-cream-100/50 mb-2">
                  Date
                </label>
                <input
                  id="res-date"
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={form.date}
                  onChange={update("date")}
                  className={`${inputClass} [color-scheme:dark]`}
                />
              </div>

              <div>
                <label htmlFor="res-time" className="block text-xs tracking-wide uppercase text-cream-100/50 mb-2">
                  <Clock className="inline w-3.5 h-3.5 mb-0.5 mr-1" />
                  Time
                </label>
                <select id="res-time" required value={form.time} onChange={update("time")} className={inputClass}>
                  <option value="" disabled className="bg-espresso-900">
                    Select a time
                  </option>
                  {restaurantConfig.reservation.timeSlots.map((t) => (
                    <option key={t} value={t} className="bg-espresso-900">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="res-notes" className="block text-xs tracking-wide uppercase text-cream-100/50 mb-2">
                  Notes <span className="normal-case text-cream-100/30">(optional)</span>
                </label>
                <textarea
                  id="res-notes"
                  rows={2}
                  placeholder="Birthday, allergy, seating preference…"
                  value={form.notes}
                  onChange={update("notes")}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="focus-ring-dark w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-ember-500 hover:bg-ember-600 text-cream-50 font-semibold text-sm px-8 py-4 transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Request Reservation
                </button>
                <p className="text-xs text-cream-100/40">
                  We'll reach out to confirm — no payment required.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
