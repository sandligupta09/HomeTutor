import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://home-tutor-nu.vercel.app";

  return [
    "",
    "/about",
    "/tutors",
    "/find-a-tutor",
    "/become-a-tutor",
    "/contact",
    "/areas/raj-nagar-extension",
    "/privacy",
    "/terms",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.7,
  }));
}