import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServiceArea() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Where We Work"
          title="Available across Canada"
          description="K GROUP takes on residential, commercial, and hospitality projects nationwide, and travels for the right project."
          align="center"
          className="mx-auto"
        />
      </Container>
    </section>
  );
}
