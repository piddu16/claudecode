// ─────────────────────────────────────────────────────────────
//  EDIT THESE BEFORE PRINTING — they fill the footer of all 3 flyers.
//  Leave a value as "" to hide that item.
// ─────────────────────────────────────────────────────────────
window.RIKO_EVENT = {
  eventLine: "Meet us at [EVENT NAME] · New Delhi · Stall [NO.]",
  contactName: "[Contact name]",
  phone: "+91-[PHONE]",
  email: "[email@domain]",
  website: "[website]",
  qrLabel: "Scan to try Riko",
  // Path to a QR code image (PNG/SVG) placed in this folder, e.g. "qr.png".
  // Leave "" to show a placeholder box.
  qrImage: ""
};

// ── fills the footer; no need to touch below ──
document.addEventListener("DOMContentLoaded", () => {
  const d = window.RIKO_EVENT;
  document.querySelectorAll("[data-f]").forEach(el => {
    const v = d[el.dataset.f];
    if (!v) { el.remove(); return; }
    el.textContent = v;
  });
  document.querySelectorAll(".qr").forEach(el => {
    if (d.qrImage) el.innerHTML = `<img src="${d.qrImage}" alt="QR code">`;
  });
});
