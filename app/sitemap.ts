import type { MetadataRoute } from "next";

const lastModified = new Date("2026-12-13T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://dorefinai.com/", lastModified, changeFrequency: "monthly", priority: 1 },
    { url: "https://dorefinai.com/products", lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: "https://dorefinai.com/how-it-works", lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: "https://dorefinai.com/about", lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://dorefinai.com/contact", lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: "https://dorefinai.com/privacy", lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: "https://dorefinai.com/terms", lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
