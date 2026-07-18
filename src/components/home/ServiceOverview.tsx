import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { services } from "@/data/services";

const featured = ["residential", "commercial", "hospitality"] as const;

export function ServiceOverview() {
  const items = services.filter((s) => featured.includes(s.slug as (typeof featured)[number]));

  return (
    <section className="bg-brand-fog py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Renovation work across every setting"
          description="From family homes to guest-facing hospitality spaces, K GROUP brings the same standard of craftsmanship and communication to every project type."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          {items.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group block bg-brand-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-black"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <div className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <MediaPlaceholder label={service.shortName} aspect="aspect-[5/4]" />
                  )}
                </div>
              </div>
              <div className="p-7">
                <h3 className="text-display-3 text-brand-black">{service.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-graphite">
                  {service.summary}
                </p>
                <span className="link-underline mt-5 inline-block text-sm font-medium text-brand-black">
                  Explore {service.shortName}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
