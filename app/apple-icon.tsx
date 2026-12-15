import { ImageResponse } from "next/og";
import { BrandMark } from "./brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#17324D", borderRadius: 0 }}>
        <BrandMark size={140} />
      </div>
    ),
    { ...size }
  );
}
export const dynamic = "force-static";
