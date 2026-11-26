# مركز انفيرتر – Electronic Inverter Center

Arabic (RTL) website for مركز انفيرتر in Marka, Amman: electric and hybrid car repair, inverter and
car-computer repair and programming. Built from the JHM template (Next.js + TypeScript + Tailwind,
exported as static files). No backend: bookings open WhatsApp with a ready message.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # optimises photos, then writes the static site to ./out
```

Requires Node.js 20.9 or newer.

**Status: demo before client approval.** Every page has `<meta name="robots" content="noindex">`.
When the client approves, set `indexable: true` in `site.config.ts` and rebuild.

---

## Pages

- `/`: hero, services (main service first and larger), cars we service, gallery, Google reviews,
  location & hours (map, call / WhatsApp / directions), booking form.
- `/cars/<model>/`: one page per model in `site.config.ts → cars` (e.g. `/cars/nissan-leaf/`), with
  its own title and description, common services, and the booking form pre-filled with the model.
  Add a model to the list and its page, sitemap entry and links appear on the next build.

## Edit the content: `site.config.ts`

Everything the site says lives in [`site.config.ts`](site.config.ts): name, headline, rating,
services, cars, reviews, location, hours, phone/WhatsApp and colours.

- **To confirm with the client** (marked in the file): the services (taken from the shop signs),
  the car models and the services listed per model, and the map embed link.
- **Map:** `location.mapEmbedUrl` is a Google Maps search for the shop. For the exact pin:
  Google Maps → the shop → *Share* → *Embed a map* → copy the link inside `src="…"`.
  The "الاتجاهات" buttons already use the exact place link (`location.mapsUrl`).
- **WhatsApp:** every message sent from the site starts with `booking.messagePrefix`
  (`حجز من الموقع ✅`), so the shop can tell site bookings apart.
- **Reviews:** real Google reviews, copied word for word (line breaks with `\n`).
- **Hours:** 24-hour times per day; `null` means closed. Days with the same hours are grouped.
- **Colours:** light theme from the white shop sign: off-white page, navy text, blue headings and
  links, lime buttons (dark text on lime), navy header/footer.

Interface text (button labels, form errors, section titles) is in `src/lib/dictionary.ts`.

If something in the config is wrong (a malformed phone number, a missing photo, an unknown service
id on a car), `npm run dev` and `npm run build` stop with a message saying exactly what to fix.

## Photos

Photos live in `public/images/inverter/`. To swap one, replace the file with the same name.

| File | Used for |
|---|---|
| `logo-on-black.png` | Header and footer (its black background blends into the navy) |
| `logo-transparent.png` | Backup only, not shown (its small yellow text is weak on light backgrounds) |
| `storefront-bays.jpg` | Hero (three bays under the white sign); car pages without their own photo |
| `storefront-ev.jpg` | Gallery; Nissan Leaf and Kia Soul EV pages |
| `battery-pack.jpg` | Beside the main service (inverter) |

Every build creates small WebP copies of each photo (`public/images/_generated`, not committed).
After changing the logo or the hero photo, run `npm run social-images` to rebuild `og.jpg`
(WhatsApp/Facebook preview) and the browser/phone icons, and commit the results.

## Deploy

### Netlify Drop (current)

Run `npm run build`, then drag the `out` folder (or a zip of its contents, with `index.html` at
the top level) onto https://app.netlify.com/drop, or onto **Deploys** of the existing site to update
it. `siteUrl` in `site.config.ts` is `https://inverter-ev.netlify.app`; change it if the site gets
another address or a domain, then rebuild.

### Netlify from GitHub

**Base directory:** `inverter-site`. Build command and publish folder come from
[`netlify.toml`](netlify.toml) (`npm run build`, `out`).

## Checked before delivery

- Screenshots at 375px and 1440px reviewed; no horizontal overflow; RTL throughout.
- Lighthouse (mobile, compressed like on Netlify): Performance 89–92, Accessibility 100,
  Best Practices 100. SEO is 100 except "page is blocked from indexing", which is the intended
  `noindex` of the demo.
- Every WhatsApp link (44 across the pages) and the booking form message start with
  `حجز من الموقع ✅`.
- JSON-LD: one `AutoRepair` for the single location; car pages add a breadcrumb and a `Service`.
- Motion: only the hero text fades in once on load; turned off for visitors who prefer reduced motion.
