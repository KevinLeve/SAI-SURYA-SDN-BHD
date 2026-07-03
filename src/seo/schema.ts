import { COMPANY, SITE_URL } from "../constants/company";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY.legalName,
  legalName: COMPANY.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/images/hero.jpg`,
  image: `${SITE_URL}/images/hero.jpg`,
  description:
    "Sai Surya SDN BHD is an industrial scrap recycling and waste management company based in Brunei Darussalam, providing metal recycling, industrial waste handling and scrap collection services.",
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/founder#person`,
    name: COMPANY.founder,
  },
  foundingDate: `${COMPANY.founded}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.line,
    addressLocality: COMPANY.address.locality,
    postalCode: COMPANY.address.postalCode,
    addressCountry: "BN",
  },
  telephone: COMPANY.phone,
  email: COMPANY.email,
  sameAs: [COMPANY.social.facebook, COMPANY.social.instagram, COMPANY.social.linkedin],
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "RecyclingCenter",
  "@id": `${SITE_URL}/#localbusiness`,
  name: COMPANY.legalName,
  image: `${SITE_URL}/images/hero.jpg`,
  url: SITE_URL,
  telephone: COMPANY.phone,
  email: COMPANY.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.line,
    addressLocality: COMPANY.address.locality,
    postalCode: COMPANY.address.postalCode,
    addressCountry: "BN",
  },
  openingHoursSpecification: {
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
    opens: "08:00",
    closes: "18:00",
  },
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/founder#person`,
  name: COMPANY.founder,
  jobTitle: COMPANY.founderTitle,
  image: `${SITE_URL}/images/owner.jpg`,
  url: `${SITE_URL}/founder`,
  worksFor: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY.legalName,
  },
  affiliation: {
    "@type": "Organization",
    name: COMPANY.legalName,
    url: SITE_URL,
  },
  sameAs: [COMPANY.social.linkedin],
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What areas does Sai Surya SDN BHD serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sai Surya SDN BHD provides industrial scrap recycling and waste management services across Brunei Darussalam, serving factories, manufacturing plants, construction companies and government organisations.",
      },
    },
    {
      "@type": "Question",
      name: "What types of scrap metal does Sai Surya recycle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We recycle ferrous and non-ferrous metals including steel, iron, aluminium and copper, sourced from industrial, construction and commercial sites.",
      },
    },
    {
      "@type": "Question",
      name: "Who founded Sai Surya SDN BHD?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sai Surya SDN BHD was founded by Arul Anthony Pillai, who continues to lead the company as Founder & Managing Director.",
      },
    },
    {
      "@type": "Question",
      name: "How do I schedule a scrap collection?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can schedule a collection by calling +673 715 7354, messaging on WhatsApp, or submitting an enquiry through the contact form on this website.",
      },
    },
  ],
};
