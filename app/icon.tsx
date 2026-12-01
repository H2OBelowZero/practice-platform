import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const { primary, accentSoft } = SITE.palette;
  const initials = SITE.brand ? "S" : SITE.practitioner.split(/\s+/).slice(0, 2).map((word) => word[0]).join("");
  return new ImageResponse(
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", borderRadius: 14, background: primary, color: accentSoft, fontSize: 28, fontWeight: 700 }}>{initials}</div>,
    size,
  );
}
