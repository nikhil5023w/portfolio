/**
 * Custom Next.js image loader.
 * Unsplash/Pexels serve resized, AVIF/WebP-negotiated images from their own CDN,
 * so we request the exact width Next asks for instead of proxying originals.
 * Local images are returned as-is (they live in /public and are pre-sized).
 */
export default function imageLoader({ src, width, quality }) {
  const q = quality || 72;
  if (src.startsWith("https://images.unsplash.com")) {
    const url = new URL(src);
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(q));
    return url.toString();
  }
  if (src.startsWith("https://images.pexels.com")) {
    const url = new URL(src);
    url.searchParams.set("auto", "compress");
    url.searchParams.set("cs", "tinysrgb");
    url.searchParams.set("w", String(width));
    return url.toString();
  }
  return src;
}
