export const SITE_URL = "https://readyset-golf.com/";
export const SITE_NAME = "Ready Set Golf";
export const SITE_TITLE = "Portable Golf Simulator Rentals | Palm Beach County";
export const SITE_DESCRIPTION =
  "Ready Set Golf delivers indoor and outdoor portable golf simulator rentals for homes, parties, and events across Palm Beach County and South Florida.";
export const OG_IMAGE = "https://readyset-golf.com/backyard.webp";
export const BUSINESS_ID = "https://readyset-golf.com/#business";
export const WEBSITE_ID = "https://readyset-golf.com/#website";

export const faqs = [
  {
    question: "Can I book a rental now?",
    answer:
      "We’re opening soon. Join the waitlist through our customer interest survey for grand opening offers. The survey is not a reservation.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We deliver and set up portable golf simulators at homes, businesses, and event venues throughout South Florida.",
  },
  {
    question: "How much space do I need?",
    answer:
      "You’ll need a flat area with enough clearance for a full golf swing, the enclosure, and a safe spot for spectators. Measure the width, depth, and overhead clearance of your space so the setup can be confirmed before booking.",
  },
  {
    question: "Can I play indoors or outdoors?",
    answer:
      "Yes. The portable setup works in open indoor spaces and outdoors in suitable weather. For outdoor events, plan for shade or evening play so the screen is easy to see.",
  },
  {
    question: "Do I need golf experience?",
    answer:
      "No. You can take your first swing, practice on your own, or play a multiplayer round with experienced golfers.",
  },
  {
    question: "What are the rental rates?",
    answer:
      "Rental pricing hasn’t been announced yet. Tell us about your preferred rental length and event in the customer interest survey to receive opening offers.",
  },
] as const;

export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EntertainmentBusiness",
        "@id": BUSINESS_ID,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        image: OG_IMAGE,
        areaServed: [
          { "@type": "AdministrativeArea", name: "Palm Beach County" },
          { "@type": "City", name: "West Palm Beach" },
          { "@type": "City", name: "Royal Palm Beach" },
          { "@type": "City", name: "Wellington" },
          { "@type": "City", name: "Boca Raton" },
          { "@type": "City", name: "Delray Beach" },
          { "@type": "City", name: "Jupiter" },
          { "@type": "City", name: "Palm Beach Gardens" },
          { "@type": "AdministrativeArea", name: "South Florida" },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://readyset-golf.com/#service",
        name: "Indoor and outdoor portable golf simulator rentals",
        serviceType: "Portable golf simulator rental",
        description:
          "Delivery and setup of portable golf simulators for indoor and outdoor homes, parties, and corporate events in Palm Beach County and South Florida.",
        provider: { "@id": BUSINESS_ID },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Palm Beach County" },
          { "@type": "AdministrativeArea", name: "South Florida" },
        ],
        url: SITE_URL,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        publisher: { "@id": BUSINESS_ID },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://readyset-golf.com/#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://readyset-golf.com/#faq",
        url: `${SITE_URL}#faq`,
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      },
    ],
  };
}
