import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://alokdas.com.np";

  return [
    {
      url: baseUrl,

      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/hotel-growth`,

      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hotel-training`,

      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/local-business-growth`,

      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/airbnb-listing-nepal`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/graphic-design`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/passions/telkot-homestay-model`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,

      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
