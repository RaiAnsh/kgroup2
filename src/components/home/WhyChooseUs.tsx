import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    title: "Craftsmanship first",
    body: "Every finish is treated as visible work, the kind clients notice and mention to friends.",
  },
  {
    title: "Clear communication",
    body: "Clients are kept informed at each stage and involved in decisions on materials and finishes.",
  },
  {
    title: "Clean, respectful sites",
    body: "Job sites are kept organized and other areas of the property protected throughout the build.",
  },
  {
    title: "Built for the long term",
    body: "Many clients return for their next project. The goal is a working relationship, not a single job.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why K GROUP"
          title="What clients consistently point to"
          description="Feedback from past clients, including the full reviews below, tends to focus on the same handful of things."
        />

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {reasons.map((reason, i) => (
            <div key={reason.title} className="border-t border-brand-line pt-6">
              <span className="text-eyebrow text-brand-grey">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-display-3 mt-3 text-brand-black">{reason.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-graphite">
                {reason.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
