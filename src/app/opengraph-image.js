import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — Freelance Full Stack Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card for pages without a specific photo. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fafaf7",
          padding: "72px 80px",
          color: "#171717",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 6, color: "#6f6f6b" }}>
          <span>{siteConfig.wordmark}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 12, height: 12, borderRadius: 6, background: "#2742e0" }} />
            FULL STACK DEVELOPER
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -3, fontWeight: 600, maxWidth: 1000 }}>
            Building digital experiences that move businesses forward.
          </div>
          <div style={{ marginTop: 32, fontSize: 28, color: "#3d3d3a", maxWidth: 900 }}>
            Websites · E-commerce · Web applications · Booking systems
          </div>
        </div>
        <div style={{ display: "flex", height: 6, width: 160, background: "#2742e0" }} />
      </div>
    ),
    size
  );
}
