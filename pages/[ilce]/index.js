import SeoHead from "../../components/SeoHead"
import { ilceler } from "../../data/ilceler"
import { hizmetler } from "../../data/hizmetler"
import { localBusinessSchema, breadcrumbSchema } from "../../lib/schema"
import Link from "next/link"

export default function IlceSayfasi({ ilce, ilceHizmetler }) {
  const schema = [
    localBusinessSchema(ilce),
    breadcrumbSchema([
      { name: "Ana Sayfa", url: "/" },
      { name: ilce.ad, url: `/${ilce.slug}` }
    ])
  ]
  return (
    <>
      <SeoHead
        title={`${ilce.ad} Hizmetleri | Hizmetim Gelsin`}
        description={`${ilce.ad} temizlik, boya ve tadilat hizmeti. ${ilce.aciklama}`}
        canonical={`https://hizmetimgelsin.com/${ilce.slug}`}
        schema={schema}
      />
      <main style={{ maxWidth: 800, margin: "0 auto", padding: "2rem" }}>
        <nav>
          <Link href="/">Ana Sayfa</Link> › {ilce.ad}
        </nav>
        <h1>{ilce.ad} Hizmetleri</h1>
        <p>{ilce.aciklama}</p>
        <h2>Hizmetlerimiz</h2>
        {ilceHizmetler.map(h => (
          <div key={h.slug}>
            <Link href={`/${ilce.slug}/${h.slug}`}>{h.ad}</Link>
          </div>
        ))}
      </main>
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: ilceler.map(i => ({ params: { ilce: i.slug } })),
    fallback: false
  }
}

export async function getStaticProps({ params }) {
  const ilce = ilceler.find(i => i.slug === params.ilce)
  if (!ilce) return { notFound: true }
  const ilceHizmetler = hizmetler.filter(h => ilce.hizmetler.includes(h.slug))
  return { props: { ilce, ilceHizmetler } }
}
