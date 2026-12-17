import { Container } from "@/components/ui/Container";

const points = [
  "Quality craftsmanship on every job, regardless of scale",
  "Clean, organized job sites from start to finish",
  "Direct, responsive communication throughout the project",
  "Residential, commercial, and hospitality experience",
];

export function TrustStrip() {
  return (
    <section className="border-y border-brand-line bg-brand-fog py-14">
      <Container>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed text-brand-graphite">
              <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand-black" />
              {point}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
