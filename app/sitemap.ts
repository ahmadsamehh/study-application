export const revalidate = 86400 // regenerate once per day

export default function sitemap() {
  const baseUrl = "https://study-inegypt.com"
  const now = new Date()

  // List your public routes here. Add more as you create pages.
  const routes = [
    {
      path: "/",
      changeFrequency: "weekly" as const,
      priority: 1,
    },
  ]

  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))
}
