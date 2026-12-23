// Dates are MMDD; a range may wrap past New Year. The first match wins.
const SEASONS = [
  { name: "newyear", from: 1231, to: 102, glyphs: ["✦", "✧", "•"], count: 24 },
  {
    name: "christmas",
    from: 1215,
    to: 107,
    glyphs: ["❄", "❅", "❆"],
    count: 45,
  },
  {
    name: "valentine",
    from: 214,
    to: 214,
    glyphs: ["♥"],
    count: 20,
    rise: true,
  },
  { name: "spring", from: 320, to: 515, count: 22, petal: true },
  {
    name: "halloween",
    from: 1024,
    to: 1101,
    glyphs: ["🦇"],
    count: 6,
    fly: true,
  },
  { name: "autumn", from: 922, to: 1120, glyphs: ["🍂", "🍁"], count: 14 },
  { name: "winter", from: 1201, to: 228, glyphs: ["❄", "•"], count: 20 },
];
const FALL_SECONDS = { min: 12, spread: 14 };
const SWAY_PX = 60;
const SIZE_REM = { min: 0.6, spread: 0.7 };
const FLAP_SECONDS = 0.18;
const FLY_BAND_VH = { min: 3, spread: 30 };
const COLUMN_PX = 56 * 16;
const PHONE_SHARE = 1 / 3;
const POST_SHARE = 1 / 2;
const MIN_MARGIN_PX = 48;

const random = (min, spread) => min + Math.random() * spread;
const pick = (items) => items[Math.floor(Math.random() * items.length)];

function inRange(day, { from, to }) {
  return from <= to ? day >= from && day <= to : day >= from || day <= to;
}

function current() {
  const asked = new URLSearchParams(location.search).get("season");
  if (asked) return SEASONS.find((season) => season.name === asked);
  const now = new Date();
  const day = (now.getMonth() + 1) * 100 + now.getDate();
  return SEASONS.find((season) => inRange(day, season));
}

// Read before the page changes, so the browser lays it out once, not per particle.
const width = innerWidth;

// Keep particles beside the text column; a phone has no margin, so they use the whole width.
function across() {
  const margin = (width - COLUMN_PX) / 2;
  if (margin < MIN_MARGIN_PX) return random(0, width);
  return Math.random() < 0.5
    ? random(0, margin)
    : random(width - margin, margin);
}

// Phones have no margins and posts are for reading, so both get fewer particles.
function density() {
  const phone = width - COLUMN_PX < 2 * MIN_MARGIN_PX;
  const post = document.querySelector("article") !== null;
  return (phone ? PHONE_SHARE : 1) * (post ? POST_SHARE : 1);
}

function scatter(season) {
  const count = Math.round(season.count * density());
  const layer = document.createElement("div");
  layer.className = [
    "season",
    season.rise && "rise",
    season.fly && "fly",
    season.petal && "petals",
  ]
    .filter(Boolean)
    .join(" ");
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("span");
    const seconds = random(FALL_SECONDS.min, FALL_SECONDS.spread);
    if (!season.petal) particle.textContent = pick(season.glyphs);
    if (!season.fly) particle.style.left = `${across()}px`;
    particle.style.fontSize = `${random(SIZE_REM.min, SIZE_REM.spread)}rem`;
    particle.style.animationDuration = `${seconds}s, ${FLAP_SECONDS}s`;
    particle.style.animationDelay = `${-random(0, seconds)}s, 0s`;
    if (season.fly) {
      particle.style.setProperty(
        "--y",
        `${random(FLY_BAND_VH.min, FLY_BAND_VH.spread)}vh`,
      );
      particle.style.setProperty("--dir", Math.random() < 0.5 ? 1 : -1);
    }
    particle.style.setProperty("--sway", `${random(-SWAY_PX, 2 * SWAY_PX)}px`);
    layer.append(particle);
  }
  document.body.append(layer);
}

const season = current();
if (season) {
  document.documentElement.dataset.season = season.name;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) scatter(season);
}
