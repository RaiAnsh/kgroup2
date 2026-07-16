import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Request a Quote",
  description:
    "Request a renovation consultation and estimate from K Group & Co Ltd for residential, commercial, or hospitality projects across Ontario and Canada.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title="Tell us about your project"
        description="A few details help K Group prepare for the conversation. This is a request for a consultation and estimate, not a final price."
      />

      <section className="py-24 sm:py-32">
        <Container size="narrow">
          <QuoteForm />
        </Container>
      </section>
    </>
  );
}
