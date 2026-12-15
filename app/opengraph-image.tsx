import { ImageResponse } from "next/og";
import { BrandMark } from "./brand-mark";

export const alt = "SeniorChecklist: buying guides and checklists for seniors and caregivers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#17324D", color: "#F7F3EA" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <BrandMark size={120} />
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
            <span>Senior</span><span style={{ color: "#2F7D78" }}>Checklist</span>
          </div>
        </div>
        <div style={{ marginTop: 40, fontSize: 40, color: "rgba(244,244,241,0.75)" }}>Practical checklists and buying guides for safer, easier living.</div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 18, display: "flex", background: "repeating-linear-gradient(-45deg, #2F7D78 0 22px, #17324D 22px 44px)" }} />
      </div>
    ),
    { ...size }
  );
}
export const dynamic = "force-static";
