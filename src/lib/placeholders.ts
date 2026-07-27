/**
 * Generated, on-brand placeholder art (duotone + halftone, vintage palette).
 * Used as graceful fallbacks until real assets are dropped into /public.
 * No emoji, no empty boxes - these are meant to look intentionally designed.
 */

const DARK = "#222831";
const GRAY = "#393e46";
const TAN = "#948979";
const CREAM = "#dfd0b8";

function toDataUri(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Escape characters that are illegal inside SVG/XML text nodes. */
function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** 4:5 portrait placeholder - an abstract figure + monogram. */
export function portraitPlaceholder(): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${GRAY}"/>
      <stop offset="1" stop-color="${DARK}"/>
    </linearGradient>
    <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.4" fill="${TAN}" fill-opacity="0.28"/>
    </pattern>
  </defs>
  <rect width="800" height="1000" fill="url(#g)"/>
  <rect width="800" height="1000" fill="url(#dots)"/>
  <circle cx="400" cy="380" r="150" fill="${TAN}" fill-opacity="0.18"/>
  <path d="M170 1000 C170 720 300 620 400 620 C500 620 630 720 630 1000 Z" fill="${TAN}" fill-opacity="0.18"/>
  <text x="400" y="450" font-family="Georgia, serif" font-size="200" font-style="italic" fill="${CREAM}" fill-opacity="0.85" text-anchor="middle">YV</text>
  <rect x="22" y="22" width="756" height="956" fill="none" stroke="${TAN}" stroke-opacity="0.4" stroke-width="2"/>
</svg>`;
  return toDataUri(svg);
}

/** 16:10 project thumbnail placeholder - big index + preview label. */
export function projectPlaceholder(index: number, title: string): string {
  const label = escapeXml(`PREVIEW · ${title}`.toUpperCase());
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${GRAY}"/>
      <stop offset="1" stop-color="${DARK}"/>
    </linearGradient>
    <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.4" fill="${TAN}" fill-opacity="0.22"/>
    </pattern>
  </defs>
  <rect width="1200" height="750" fill="url(#g)"/>
  <rect width="1200" height="750" fill="url(#dots)"/>
  <text x="600" y="500" font-family="Georgia, serif" font-size="440" font-style="italic" fill="${CREAM}" fill-opacity="0.10" text-anchor="middle">${String(index).padStart(2, "0")}</text>
  <!-- Label sits at the bottom: the card overlays its own badges across the top edge. -->
  <text x="60" y="690" font-family="ui-monospace, monospace" font-size="26" letter-spacing="6" fill="${TAN}">${label}</text>
  <rect x="20" y="20" width="1160" height="710" fill="none" stroke="${TAN}" stroke-opacity="0.35" stroke-width="2"/>
</svg>`;
  return toDataUri(svg);
}
