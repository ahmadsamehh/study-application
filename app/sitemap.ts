import { MetadataRoute } from 'next'

export const revalidate = 86400 // regenerate once per day

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://study-inegypt.com"
  const now = new Date()

  // Main pages with optimized priorities and change frequencies
  const routes = [
    {
      path: "/",
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    // Add more routes as you create them
    // Example:
    // {
    //   path: "/universities",
    //   changeFrequency: "weekly" as const,
    //   priority: 0.9,
    // },
    // {
    //   path: "/services",
    //   changeFrequency: "weekly" as const,
    //   priority: 0.9,
    // },
    // {
    //   path: "/about",
    //   changeFrequency: "monthly" as const,
    //   priority: 0.8,
    // },
    // {
    //   path: "/contact",
    //   changeFrequency: "monthly" as const,
    //   priority: 0.7,
    // },
  ]

  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))
}
