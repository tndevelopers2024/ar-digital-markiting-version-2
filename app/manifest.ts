import type { MetadataRoute } from "next";
import { config } from "@/lib/config";
import { site } from "@/lib/site";

// Used by Android "Add to Home Screen". The 192/512 icons are rendered from app/icon.svg.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: config.name,
    short_name: "AR Digital",
    description: config.description,
    start_url: "/",
    display: "standalone",
    background_color: site.backgroundColor,
    theme_color: site.themeColor,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
