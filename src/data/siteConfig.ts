// Central place for business facts. Anything marked PLACEHOLDER has not been
// confirmed by the client and must be updated before launch.

export const siteConfig = {
  name: "K GROUP & CO LTD",
  legalName: "K GROUP & CO LTD",
  shortName: "K GROUP",
  tagline: "Renovations Defined by Detail",
  description:
    "K GROUP & CO LTD is a general renovation company serving clients across Canada, delivering residential, commercial, and hospitality renovations built on craftsmanship and long-term client relationships.",

  // PLACEHOLDER — confirm before launch.
  url: "https://www.kgroupandco.ca",
  email: "info@kgroupandco.ca", // PLACEHOLDER

  // PLACEHOLDER — swap in real numbers before launch. Add/remove entries here
  // and every place that lists contacts (footer, contact page) updates itself.
  contacts: [
    { name: "Krish", phone: "+1 (000) 000-0000", phoneDisplay: "(000) 000-0000" },
    { name: "Kamesha", phone: "+1 (000) 000-0000", phoneDisplay: "(000) 000-0000" },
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
