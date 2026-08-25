export function formatNaira(amount) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function buildReservationMailto(email, details) {
  const subject = encodeURIComponent(`Table reservation — ${details.name || "Guest"}`);
  const body = encodeURIComponent(
    `Name: ${details.name}\nPhone: ${details.phone}\nParty size: ${details.guests}\nDate: ${details.date}\nTime: ${details.time}\nNotes: ${details.notes || "—"}`
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
