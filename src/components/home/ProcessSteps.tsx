import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Consultation",
    body: "We discuss your space, goals, and budget, and walk the site if it's local.",
  },
  {
    title: "Proposal & Design",
    body: "You receive a clear scope, material direction, and timeline before any work begins.",
  },
  {
    title: "Build",
    body: "Work proceeds with regular updates, protected surroundings, and a clean site daily.",
  },
  {
    title: "Walkthrough & Handoff",
    body: "We review the finished space together and address anything before calling it done.",
  },
];

export function ProcessSteps() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="What working with K Group looks like"
          align="center"
          className="mx-auto"
        />

        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="text-center sm:text-left">
              <span className="text-display-3 text-brand-silver">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-medium text-brand-black">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-graphite">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
