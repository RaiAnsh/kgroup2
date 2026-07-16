import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/data/siteConfig";

export function Testimonials() {
  const shown = testimonials.slice(0, 3);

  return (
    <section className="bg-brand-fog py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Client Reviews"
            title="What past clients say"
            description="Reviews as published on HomeStars."
          />
          <a
            href={siteConfig.homeStarsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline shrink-0 text-sm font-medium text-brand-black"
          >
            Read all reviews on HomeStars
          </a>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {shown.map((t) => (
            <figure key={t.author + t.date} className="flex h-full flex-col bg-brand-white p-8">
              <blockquote className="flex-1 text-[15px] leading-relaxed text-brand-graphite">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-brand-line pt-4">
                <p className="text-sm font-medium text-brand-black">{t.author}</p>
                <p className="mt-0.5 text-xs text-brand-grey">
                  {t.project} &middot; via {t.source}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
