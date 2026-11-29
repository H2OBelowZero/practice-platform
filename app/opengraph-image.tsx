import { ImageResponse } from "next/og";
import { LOCATION, SITE } from "@/lib/site";

export const alt = SITE.practitioner;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { canvas, ink, primary, primarySoft, accent } = SITE.palette;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", background: canvas, color: ink, padding: 84 }}>
        <div style={{ display: "flex", position: "absolute", top: -100, right: -200, width: 500, height: 830, borderRadius: 320, border: `30px solid ${accent}`, background: primarySoft }} />
        <div style={{ display: "flex", fontSize: 33, color: primary, marginBottom: 16 }}>{SITE.role}{LOCATION && ` · ${LOCATION}`}</div>
        <div style={{ display: "flex", maxWidth: 820, fontSize: 80, lineHeight: 1.1, fontWeight: 700 }}>{SITE.practitioner}</div>
        <div style={{ display: "flex", maxWidth: 770, marginTop: 28, fontSize: 33 }}>{SITE.introduction}</div>
      </div>
    ),
    size,
  );
}
