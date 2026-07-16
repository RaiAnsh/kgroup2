import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function QuoteCta() {
  return (
    <section className="bg-brand-black py-24 sm:py-28">
      <Container className="text-center">
        <h2 className="text-display-2 mx-auto max-w-2xl text-brand-white">
          Have a renovation in mind?
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-brand-silver">
          Tell us about your project and we&apos;ll follow up to discuss scope, timeline, and next
          steps.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/quote" variant="primaryOnDark">
            Request a Quote
          </Button>
          <Button href="/portfolio" variant="ghost">
            View Our Work
          </Button>
        </div>
      </Container>
    </section>
  );
}
