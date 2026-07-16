import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ServiceOverview } from "@/components/home/ServiceOverview";
import { VideoGallery } from "@/components/home/VideoGallery";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { StorySection } from "@/components/home/StorySection";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { Testimonials } from "@/components/home/Testimonials";
import { ServiceArea } from "@/components/home/ServiceArea";
import { QuoteCta } from "@/components/home/QuoteCta";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Renovation Contractor in Ontario & Canada",
  description:
    "K Group & Co Ltd delivers residential, commercial, and hospitality renovations across Ontario, with select projects across Canada. View our work or request a quote.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedProjects />
      <ServiceOverview />
      <VideoGallery />
      <WhyChooseUs />
      <StorySection />
      <ProcessSteps />
      <Testimonials />
      <ServiceArea />
      <QuoteCta />
    </>
  );
}
