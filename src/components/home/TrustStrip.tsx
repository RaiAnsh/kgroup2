import Image from "next/image";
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
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
          <Image
            src="/award-canadian-choice-2027.png"
            alt="Canadian Choice Award Finalist 2027"
            width={1048}
            height={995}
            className="h-36 w-auto shrink-0 sm:h-40"
          />
          <ul className="grid flex-1 gap-8 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-brand-graphite">
                <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand-black" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
