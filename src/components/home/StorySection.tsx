import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Button } from "@/components/ui/Button";

export function StorySection() {
  return (
    <section className="bg-brand-fog py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <MediaPlaceholder label="K Group team on site" aspect="aspect-[4/5]" />
          <div>
            <Eyebrow>Our Approach</Eyebrow>
            <h2 className="text-display-2 mt-5 text-brand-black">
              A long-term partner, not a one-time contractor
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-brand-graphite">
              Many clients come back to K Group for their next project, and the next after that.
              That happens because every job — large or small — gets the same level of attention:
              clear communication, careful work, and a site that stays clean and organized until
              the last day. The goal on every project is a relationship worth continuing, not
              just a completed job.
            </p>
            <div className="mt-8">
              <Button href="/about" variant="secondary">
                About K Group
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
