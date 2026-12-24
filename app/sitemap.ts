import type { MetadataRoute } from "next";

const BASE = "https://jadamz.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/work/motion`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/work/social`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/work/advertising`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/work/california-psychics`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/resume`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contact`, changeFrequency: "yearly", priority: 0.6 },
  ];
}
