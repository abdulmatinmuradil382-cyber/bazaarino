
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bazaarino.netlify.app";

  const productIds = [1, 2, 3, 4, 5, 6, 7, 8];

  const productUrls = productIds.map((id) => ({
    url: `${baseUrl}/product/${id}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      changeFrequency: "daily",
      priority: 1,
    },
    ...productUrls,
  ];
}
