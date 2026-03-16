import { SITE, GAME, SOCIALS } from "./constants";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/images/logo.png`,
    description: SITE.description,
    founder: {
      "@type": "Person",
      name: SITE.founder,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Matthews",
      addressRegion: "NC",
      addressCountry: "US",
    },
    sameAs: [
      SOCIALS.discord,
      SOCIALS.instagram,
      SOCIALS.tiktok,
      SOCIALS.twitter,
      SOCIALS.youtube,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE.email,
      contactType: "customer service",
    },
  };
}

export function videoGameSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: GAME.name,
    description: GAME.description,
    url: `${SITE.url}/tranquil-pond`,
    genre: ["Puzzle", "Casual", "Meditation"],
    gamePlatform: ["iOS", "Android"],
    applicationCategory: "Game",
    operatingSystem: ["iOS", "Android"],
    author: {
      "@type": "Organization",
      name: SITE.name,
    },
    offers: [
      {
        "@type": "Offer",
        url: GAME.iosUrl,
        availability: "https://schema.org/InStock",
        price: "0",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        url: GAME.androidUrl,
        availability: "https://schema.org/InStock",
        price: "0",
        priceCurrency: "USD",
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.href}`,
    })),
  };
}
