export const siteUrl = "https://www.neighbourhoodcocktails.com";
export const businessId = `${siteUrl}/#business`;

const address = {
  "@type": "PostalAddress",
  streetAddress: "124 Manyani East Road",
  addressLocality: "Nairobi",
  addressCountry: "KE",
};

// Site-wide LocalBusiness entity. Other pages reference it by @id.
export function getBusinessSchema(settings = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    name: "The Neighbourhood Cocktails",
    alternateName: "Neighbourhood Cocktails",
    description:
      "Mobile bar hire and cocktail catering in Nairobi for weddings, corporate events, private parties, mocktail service, and cocktail masterclasses.",
    url: siteUrl,
    logo: `${siteUrl}/images/logo.svg`,
    image: `${siteUrl}/images/green-cream.jpg`,
    telephone: "+254791672981",
    address,
    location: {
      "@type": "Place",
      name: "Hackhouse Africa",
      address,
    },
    areaServed: [
      "Nairobi",
      "Westlands",
      "Kilimani",
      "Lavington",
      "Kileleshwa",
      "Hurlingham",
      "Karen",
    ].map((name) => ({ "@type": "Place", name })),
    hasMap: settings.directionsUrl,
    sameAs: [
      settings.instagramUrl,
      settings.linkedinUrl,
      settings.substackUrl,
    ].filter(Boolean),
  };
}

// Minimal WebSite entity. Credits the studio that built the site as creator;
// the business itself stays the publisher.
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "The Neighbourhood Cocktails",
    url: siteUrl,
    publisher: { "@id": businessId },
    creator: {
      "@type": "Organization",
      name: "Malaika Studios",
      url: "https://malaikastudios.co.ke",
    },
  };
}
