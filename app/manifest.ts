import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bachata al Aire Libre - Carlos Yépez",
    short_name: "Bachata Málaga",
    description:
      "Clases de salsa y bachata al aire libre en Málaga con Carlos Yépez. Aprende a bailar en un ambiente divertido y relajado.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#005a9c",
    orientation: "portrait",
    icons: [
      {
        src: "/favicon/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    categories: ["education", "lifestyle", "entertainment"],
    lang: "es-ES",
    dir: "ltr",
  };
}
