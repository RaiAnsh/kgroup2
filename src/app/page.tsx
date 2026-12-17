import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { AwardBadge } from "@/components/home/AwardBadge";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ServiceOverview } from "@/components/home/ServiceOverview";
import { VideoGallery } from "@/components/home/VideoGallery";
import { Testimonials } from "@/components/home/Testimonials";
import { ServiceArea } from "@/components/home/ServiceArea";
import { QuoteCta } from "@/components/home/QuoteCta";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Renovation Contractor in Canada",
  description:
    "K GROUP & CO LTD delivers residential, commercial, and hospitality renovations across Canada. View our work or request a quote.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <AwardBadge />
      <TrustStrip />
      <FeaturedProjects />
      <ServiceOverview />
      <VideoGallery />
      <Testimonials />
      <ServiceArea />
      <QuoteCta />
    </>
  );
}
