import SeoHead from "../../components/SeoHead"
import { ilceler } from "../../data/ilceler"
import { hizmetler } from "../../data/hizmetler"
import { localBusinessSchema, breadcrumbSchema } from "../../lib/schema"
import Link from "next/link"

export default function IlceHizmet({ ilce, hizmet }) {
  const schema = [
    localBusinessSchema(ilce, hizmet),
    breadcrumbSchema([
      { name: "Ana Sayfa", url: "/" },
      { name: ilce.ad, url: `/${ilce.slug}` },
      { name: hizmet.ad, url: `/${ilce.slug}/${hizmet.slug}` }
    ])
  ]
  return (
    <>
      <SeoHead
        title={`${ilce.ad} ${hizmet.ad} | Hizmetim Gelsin`}
        description={`${ilce.ad} profesyonel ${hizmet.ad} hizmeti. Sözleşmeli çalışma, garantili sonuç.`}
        canonical={`https://hizmetimgelsin.com/${ilce.slug}/${hizmet.slug}`}
        schema={schema}
      />
      <main style={{ maxWidth: 800, margin: "0 auto", padding: "2rem" }}>
        <nav>
          <Link href="/">Ana Sayfa</Link> ›{" "}
          <Link href={`/${ilce.slug}`}>{ilce.ad}</Link> ›{" "}
          {hizmet.ad}
        </nav>
        <h1>{ilce.ad} {hizmet.ad}</h1>
        <p>{hizmet.aciklama}</p>
        <p>{ilce.aciklama}</p>
        <h2>Teklif Al</h2>
        <a href="https://wa.me/90XXXXXXXXXX">WhatsApp ile Teklif Al</a>
      </main>
    </>
  )
}

export async function getStaticPaths() {
  const paths = []
  ilceler.forEach(ilce => {
    ilce.hizmetler.forEach(hSlug => {
      paths.push({ params: { ilce: ilce.slug, hizmet: hSlug } })
    })
  })
  return { paths, fallback: false }
}

export async function getStaticProps({ params }) {
  const ilce = ilceler.find(i => i.slug === params.ilce)
  const hizmet = hizmetler.find(h => h.slug === params.hizmet)
  if (!ilce || !hizmet) return { notFound: true }
  return { props: { ilce, hizmet } }
}
