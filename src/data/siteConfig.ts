// Central place for business facts. Anything marked PLACEHOLDER has not been
// confirmed by the client and must be updated before launch.

export const siteConfig = {
  name: "K GROUP & CO LTD",
  legalName: "K GROUP & CO LTD",
  shortName: "K GROUP",
  tagline: "Renovations Defined by Detail",
  foundedYear: 2005,
  description:
    "K GROUP & CO LTD is a multifunctional company regarding all products for a majority of industries, delivering residential, commercial, and hospitality renovations across Canada built on craftsmanship and long-term client relationships.",

  url: "https://www.kgroupltd.ca",
  email: "info@k-groupltd.com",

  // Add/remove entries here and every place that lists contacts (footer,
  // contact page) updates itself.
  contacts: [
    { name: "Krish", phone: "+1 647-951-4707", phoneDisplay: "647-951-4707" },
    { name: "Kamesha", phone: "+1 437-361-9757", phoneDisplay: "437-361-9757" },
  ],
  instagramUrl: "https://www.instagram.com/kgroup.ca/", // confirm handle is current
  instagramHandle: "@kgroup.ca",
  homeStarsUrl: "https://www.homestars.com/profile/2953430-k-group/reviews",

  serviceArea: {
    statement: "Taking on residential, commercial, and hospitality projects across Canada.",
  },

  // Do not publish an address until the client confirms one exists to share publicly.
  address: null as null | {
    street: string;
    city: string;
    region: string;
    postalCode: string;
  },

  // The business card states "Fully Insured" — treated as unverified until
  // the client confirms wording, license numbers, and coverage details.
  insuranceClaimConfirmed: false,

  socials: {
    instagram: "https://www.instagram.com/kgroup.ca/",
  },
} as const;

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerServiceLinks = [
  { label: "Residential Renovations", href: "/services/residential" },
  { label: "Commercial Renovations", href: "/services/commercial" },
  { label: "Hospitality & Hotels", href: "/services/hospitality" },
  { label: "Kitchens", href: "/services/kitchens" },
  { label: "Bathrooms", href: "/services/bathrooms" },
  { label: "Basements", href: "/services/basements" },
] as const;
