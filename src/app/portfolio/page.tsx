import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { QuoteCta } from "@/components/home/QuoteCta";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Browse residential, commercial, and hospitality renovation projects from K Group & Co Ltd across Ontario and Canada.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="A record of the work"
        description="Filter by category to see the kind of renovation work K Group takes on, from single rooms to full-scope builds."
      />

      <section className="py-24 sm:py-32">
        <Container>
          <PortfolioGrid projects={projects} />
        </Container>
      </section>

      <QuoteCta />
    </>
  );
}
