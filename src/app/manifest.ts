import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DayReel — Living Proof-of-Work Reel",
    short_name: "DayReel",
    description: "Show up daily. Turn small wins into a living reel.",
    start_url: "/app",
    display: "standalone",
    background_color: "#F6F3EC",
    theme_color: "#1D4ED8",
    icons: [
      {
        src: "/brand/dayreel-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
