/**
 * Extract a 5-color palette from a website screenshot.
 * Usage: node palette.cjs public/screenshots/linear-app.webp
 * Requires: npm i sharp
 *
 * Method: take the top 1920x2160 (or the top 1.125 x width) of the screenshot,
 * downscale to 64x72 (nearest), bucket colors at 4 bits per channel, sort by
 * frequency, keep the first five that are > 56 apart in RGB space.
 */
const sharp = require("sharp");

const hex = (r, g, b) => "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();

async function palette(src) {
  const md = await sharp(src).metadata();
  const { data } = await sharp(src)
    .extract({ left: 0, top: 0, width: md.width, height: Math.min(md.height, Math.round(md.width * 1.125)) })
    .resize(64, 72, { kernel: "nearest" })
    .removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const bins = new Map();
  for (let i = 0; i < data.length; i += 3) {
    const k = ((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4);
    const e = bins.get(k) || { n: 0, r: 0, g: 0, b: 0 };
    e.n++; e.r += data[i]; e.g += data[i + 1]; e.b += data[i + 2];
    bins.set(k, e);
  }
  const colors = [...bins.values()].sort((a, b) => b.n - a.n)
    .map((e) => [Math.round(e.r / e.n), Math.round(e.g / e.n), Math.round(e.b / e.n)]);
  const out = [];
  for (const c of colors) {
    if (out.every((o) => Math.hypot(o[0] - c[0], o[1] - c[1], o[2] - c[2]) > 56)) out.push(c);
    if (out.length === 5) break;
  }
  return out.map((c) => hex(...c));
}

module.exports = { palette };
if (require.main === module) palette(process.argv[2]).then((p) => console.log(JSON.stringify(p)));
