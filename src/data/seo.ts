import { RESTAURANT } from "./restaurant";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": `${siteOrigin}/#restaurant`,
        name: RESTAURANT.name,
        servesCuisine: "Mexican",
        priceRange: "$$",
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        telephone: RESTAURANT.phoneE164,
        address: {
          "@type": "PostalAddress",
          streetAddress: RESTAURANT.street,
          addressLocality: RESTAURANT.city,
          addressRegion: RESTAURANT.state,
          postalCode: RESTAURANT.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: RESTAURANT.lat,
          longitude: RESTAURANT.lng,
        },
        hasMap: RESTAURANT.mapsUrl,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: RESTAURANT.rating,
          reviewCount: String(RESTAURANT.reviewCount),
        },
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        about: { "@id": `${siteOrigin}/#restaurant` },
      },
    ],
  };
}
