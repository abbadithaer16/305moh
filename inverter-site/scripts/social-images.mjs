/**
 * Creates the social preview image (og.jpg, 1200×630) and the browser / phone icons
 * from the logo and the storefront photo. Run after changing the logo or the hero photo:
 *
 *   npm run social-images
 *
 * The logo is expected on a black background (logo-on-black.png). Its black is turned into
 * the site's navy, the same way the header does it (blend: lighten).
 */
import path from 'node:path';
import sharp from 'sharp';

const dir = 'public/images/inverter';
const logo = path.join(dir, 'logo-on-black.png');
const photo = path.join(dir, 'storefront-bays.jpg');
const NAVY = { r: 11, g: 27, b: 51 };
const LIME = '#8BD31F';

/* ── Icons: the blue "EV" mark from the logo, centred on navy ───────────── */
// Box around the "EV" letters in logo-on-black.png (851×506), with a little margin.
const ev = { left: 8, top: 245, width: 436, height: 238 };
// The lime plug and cable overlap the "V": keep only the blue letters (everything else → black).
const { data, info } = await sharp(logo).extract(ev).removeAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 3) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
  if (!(b > r + 30 && b >= g)) data[i] = data[i + 1] = data[i + 2] = 0;
}
const evOnly = await sharp(data, { raw: info }).png().toBuffer();

async function icon(size, file) {
  const inner = Math.round(size * 0.74);
  const mark = await sharp(evOnly).resize({ width: inner }).toBuffer();
  const meta = await sharp(mark).metadata();
  await sharp({ create: { width: size, height: size, channels: 3, background: NAVY } })
    .composite([{ input: mark, left: Math.round((size - inner) / 2), top: Math.round((size - meta.height) / 2), blend: 'lighten' }])
    .png({ palette: true, quality: 90, effort: 10 })
    .toFile(path.join(dir, file));
}
await icon(192, 'icon.png');
await icon(180, 'apple-touch-icon.png');

/* ── Social image: logo on navy (right, Arabic reads right first), storefront photo (left) ── */
const W = 1200;
const H = 630;
const photoW = 600;
const shop = await sharp(photo).rotate().resize(photoW, H, { fit: 'cover', position: 'centre' }).toBuffer();
// Soft edge where the photo meets the navy panel, and the lime cable line along the seam.
const seam = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="rgb(11,27,51)" stop-opacity="0"/>
    <stop offset="1" stop-color="rgb(11,27,51)" stop-opacity="1"/>
  </linearGradient></defs>
  <rect x="${photoW - 140}" y="0" width="140" height="${H}" fill="url(#g)"/>
  <path d="M1140 520 C 1060 520, 1040 560, 960 560 C 880 560, 860 530, 790 530" stroke="${LIME}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <rect x="770" y="520" width="24" height="20" rx="5" fill="${LIME}"/>
  <path d="M770 525 H 756 M770 535 H 756" stroke="${LIME}" stroke-width="5" stroke-linecap="round"/>
</svg>`);
const badgeW = 500;
const badge = await sharp(logo).resize({ width: badgeW }).toBuffer();
const badgeH = (await sharp(badge).metadata()).height;
await sharp({ create: { width: W, height: H, channels: 3, background: NAVY } })
  .composite([
    { input: shop, left: 0, top: 0 },
    { input: seam, left: 0, top: 0 },
    { input: badge, left: photoW + Math.round((W - photoW - badgeW) / 2), top: Math.round((H - badgeH) / 2) - 30, blend: 'lighten' },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(dir, 'og.jpg'));

console.log(`Wrote og.jpg, icon.png and apple-touch-icon.png to ${dir}`);
