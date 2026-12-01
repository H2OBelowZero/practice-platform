import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.brand ?? SITE.practitioner,
    short_name: SITE.brand ? "Sinawe" : SITE.practitioner,
    description: SITE.introduction,
    start_url: "/",
    display: "standalone",
    background_color: SITE.palette.canvas,
    theme_color: SITE.palette.dark,
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png", purpose: "any" }],
  };
}
