/**
 * Colour personalities. Every accent comes from the shared brand palette
 * (blue · violet · coral) so sections feel distinct without turning into a rainbow.
 */

export const palette = {
  blue: { color: "#4563ff", tint: "#e8eeff", deep: "#2a46e6" },
  violet: { color: "#8757ff", tint: "#eee9ff", deep: "#6a3df0" },
  coral: { color: "#ff776b", tint: "#fff0e8", deep: "#ec5a4d" },
};

export const serviceTheme = {
  "website-development": palette.blue,
  "ecommerce-development": palette.coral,
  "web-application-development": palette.violet,
  "booking-systems": palette.blue,
  "website-redesign": palette.violet,
  "maintenance-support": palette.coral,
};

const cycle = [palette.blue, palette.violet, palette.coral];

/** Theme for the n-th item in a sequence (process stages, chapters, …). */
export function seqTheme(i) {
  return cycle[i % cycle.length];
}
