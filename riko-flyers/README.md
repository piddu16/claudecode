# Riko event flyers (Delhi)

Three A4 print flyers, modelled on the three reference layouts:

| File | Layout |
|---|---|
| `flyer-1-why-riko.pdf` | Benefits list with "Book a Free Demo" button (blue / mint) |
| `flyer-2-key-features.pdf` | Hero + "Key Features" 2×3 grid (orange / cream) |
| `flyer-3-fingertips.pdf` | "Business Data at your Fingertips" + checklist (navy) |

## Before printing
1. Open `event-details.js` and fill in the event name, stall number, contact name, phone, email and website.
2. Optional: put a QR code image in this folder (e.g. `qr.png`) and set `qrImage: "qr.png"`.
3. Optional: the "riko" logo is a text wordmark. Swap in the official logo if you have one.
4. Re-export the PDFs (needs Node + Playwright):
   `node render.js "$PWD" flyer-1-why-riko flyer-2-key-features flyer-3-fingertips`

The rupee figures shown on the phone screens are sample data for illustration.
