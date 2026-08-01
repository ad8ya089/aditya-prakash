import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aditya Prakash — AI Systems Engineer",
    short_name: "Aditya Prakash",
    description:
      "Portfolio of Aditya Prakash, an AI Systems Engineer building 3D spatial computing platforms, agentic AI automation, and full-stack systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#02010a",
    theme_color: "#02010a",
    lang: "en",
    categories: ["portfolio", "technology", "productivity"],
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
