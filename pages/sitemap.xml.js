import { ilceler } from "../data/ilceler"

function generateSitemap() {
  const base = "https://hizmetimgelsin.com"
  const pages = [base]
  ilceler.forEach(ilce => {
    pages.push(`${base}/${ilce.slug}`)
    ilce.hizmetler.forEach(h => {
      pages.push(`${base}/${ilce.slug}/${h}`)
    })
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(url => `  <url>
    <loc>${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>${url === base ? "1.0" : "0.8"}</priority>
  </url>`).join("\n")}
</urlset>`
}

export default function Sitemap() { return null }

export async function getServerSideProps({ res }) {
  res.setHeader("Content-Type", "text/xml")
  res.write(generateSitemap())
  res.end()
  return { props: {} }
}
