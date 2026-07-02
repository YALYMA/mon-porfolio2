import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mamadou Yaly — Développeur Web Full Stack",
    short_name: "Mamadou Yaly",
    description:
      "Portfolio de Mamadou Yaly, développeur web full stack basé à Dakar, Sénégal.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0e1a",
    theme_color: "#0a0e1a",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}
