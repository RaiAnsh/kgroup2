import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/data/siteConfig";

const cities = [
  ...siteConfig.serviceArea.primaryCities,
  ...siteConfig.serviceArea.extendedCities,
];

export function ServiceArea() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <Eyebrow>Where We Work</Eyebrow>
            <h2 className="text-display-2 mt-5 text-brand-black">
              Based in Ontario. Available across Canada.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-graphite">
              K Group takes on the majority of its projects across Ontario, and travels for
              suitable residential, commercial, and hospitality projects elsewhere in Canada.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-brand-line pt-8 sm:grid-cols-3">
            {cities.map((city) => (
              <li key={city} className="text-display-3 text-brand-black">
                {city}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
