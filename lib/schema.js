export function localBusinessSchema(ilce, hizmet = null) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Hizmetim Gelsin",
    "url": "https://hizmetimgelsin.com",
    "description": hizmet
      ? `${ilce.ad} ${hizmet.ad} hizmeti. Sözleşmeli, garantili.`
      : `${ilce.ad} güvenilir ev hizmetleri.`,
    "areaServed": {
      "@type": "City",
      "name": ilce.ad,
      "containedInPlace": { "@type": "State", "name": "Sakarya" }
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": ilce.ilce,
      "addressRegion": "Sakarya",
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": ilce.koordinat.lat,
      "longitude": ilce.koordinat.lng
    }
  }
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": item.name,
      "item": `https://hizmetimgelsin.com${item.url}`
    }))
  }
}
