import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const url = `${siteConfig.url}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      images: [{ url: "/hero-poster.jpg", width: 1920, height: 1080 }],
      locale: "en_CA",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/hero-poster.jpg"],
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    areaServed: [
      { "@type": "State", name: "Ontario" },
      { "@type": "Country", name: "Canada" },
    ],
    sameAs: [siteConfig.socials.instagram],
    serviceType: [
      "Residential Renovation",
      "Commercial Renovation",
      "Hospitality Renovation",
      "Kitchen Renovation",
      "Bathroom Renovation",
      "Basement Renovation",
    ],
  };
}
