const siteUrl = 'https://bykor.co'

const routes = [
  { url: '/', priority: 1.0, changeFrequency: 'monthly' },
  { url: '/productos/pos', priority: 0.9, changeFrequency: 'weekly' },
]

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteUrl}${route.url}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
