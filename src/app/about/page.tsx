import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { StorySection } from "@/components/home/StorySection";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { Testimonials } from "@/components/home/Testimonials";
import { ServiceArea } from "@/components/home/ServiceArea";
import { QuoteCta } from "@/components/home/QuoteCta";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "K GROUP & CO LTD is a general renovation company built on craftsmanship, clean job sites, and long-term client relationships across Canada.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About K GROUP"
        title="Renovation work, built on relationships"
        description="K GROUP takes on residential, commercial, and hospitality renovations across Canada, with a focus on doing the work properly and staying in touch with clients long after the job is done."
      />

      <section className="py-24 sm:py-32">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow>How We Work</Eyebrow>
              <h2 className="text-display-2 mt-5 text-brand-black">
                Every project treated as the start of a relationship
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-brand-graphite">
                K GROUP works across residential homes, commercial properties, and hospitality
                spaces, from kitchens and bathrooms to basements and full interior remodels. The scale of
                the project changes; the approach doesn&apos;t. Clients are kept informed at each
                stage, involved in material and finish decisions, and left with a clean, organized
                site throughout.
              </p>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-brand-graphite">
                That approach is why many clients come back for their next project. See what past
                clients have said in their own words below.
              </p>
            </div>
            <MediaPlaceholder label="K GROUP on site" aspect="aspect-[4/5]" />
          </div>
        </Container>
      </section>

      <StorySection />
      <ProcessSteps />
      <WhyChooseUs />
      <Testimonials />
      <ServiceArea />
      <QuoteCta />
    </>
  );
}
