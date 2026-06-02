import SeoHead from "../components/SeoHead"
import { ilceler } from "../data/ilceler"
import { hizmetler } from "../data/hizmetler"
import Link from "next/link"

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Hizmetim Gelsin",
  "url": "https://hizmetimgelsin.com"
}

export default function Home() {
  return (
    <>
      <SeoHead
        title="Sakarya Ev Hizmetleri | Hizmetim Gelsin"
        description="Sakarya tüm ilçelerinde temizlik, boya ve tadilat hizmeti. Sözleşmeli çalışma, escrow ödeme, garantili hizmet."
        canonical="https://hizmetimgelsin.com"
        schema={siteSchema}
      />
      <main style={{ maxWidth: 800, margin: "0 auto", padding: "2rem" }}>
        <h1>Sakarya'da Güvenilir Hizmet</h1>
        <p>Temizlik, boya, tadilat — kapınıza geliyor.</p>

        <h2>Hizmet Verdiğimiz İlçeler</h2>
        <ul>
          {ilceler.map(ilce => (
            <li key={ilce.slug}>
              <Link href={`/${ilce.slug}`}>{ilce.ad}</Link>
            </li>
          ))}
        </ul>

        <h2>Hizmetlerimiz</h2>
        <ul>
          {hizmetler.map(h => (
            <li key={h.slug}>{h.ad}</li>
          ))}
        </ul>
      </main>
    </>
  )
}
