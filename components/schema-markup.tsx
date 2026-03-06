export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: "Cape Coral Plumbing",
    image: "https://capecoralplumbing.com/images/hero-plumber.jpg",
    "@id": "https://capecoralplumbing.com",
    url: "https://capecoralplumbing.com",
    telephone: "+1-239-555-1234",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1234 SE 47th Terrace",
      addressLocality: "Cape Coral",
      addressRegion: "FL",
      postalCode: "33904",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.5629,
      longitude: -81.9495,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "247",
      bestRating: "5",
    },
    areaServed: [
      { "@type": "City", name: "Cape Coral" },
      { "@type": "City", name: "Fort Myers" },
      { "@type": "City", name: "North Fort Myers" },
      { "@type": "City", name: "Estero" },
      { "@type": "City", name: "Bonita Springs" },
      { "@type": "City", name: "Lehigh Acres" },
    ],
    sameAs: ["https://facebook.com/capecoralplumbing", "https://instagram.com/capecoralplumbing"],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function FAQSchema({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function ReviewSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Cape Coral Plumbing",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "247",
      bestRating: "5",
    },
    review: [
      {
        "@type": "Review",
        reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
        author: { "@type": "Person", name: "Sarah M." },
        reviewBody: "Absolutely the best plumbing service in Cape Coral. They arrived within 30 minutes and fixed our emergency leak quickly. Highly recommend!",
      },
      {
        "@type": "Review",
        reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
        author: { "@type": "Person", name: "James R." },
        reviewBody: "Professional, on-time, and fairly priced. They installed our new water heater and the work was flawless. Will use again!",
      },
      {
        "@type": "Review",
        reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
        author: { "@type": "Person", name: "Maria G." },
        reviewBody: "Called for a clogged drain at 10pm and they came out right away. Fixed the problem fast. Amazing 24/7 service!",
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
