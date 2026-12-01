/** Join class names, skipping falsy values. */
export function cn(...classes) {
  return classes.flat().filter(Boolean).join(" ");
}

export function formatDate(iso, opts = { day: "numeric", month: "long", year: "numeric" }) {
  return new Intl.DateTimeFormat("en-IN", { ...opts, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

/** Split "Text with *accent* words" into parts for italic serif accents. */
export function splitAccent(text) {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("*") && part.endsWith("*")
        ? { text: part.slice(1, -1), accent: true }
        : { text: part, accent: false }
    );
}

/** Remove *accent* markers for plain-text contexts (metadata, alt text). */
export function stripAccent(text) {
  return text.replace(/\*/g, "");
}
