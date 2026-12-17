import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { videoUrl, posterUrl } from "@/lib/media";

const descriptors = ["Residential", "Commercial", "Hospitality"];

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-brand-black">
      <video
        className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        src={videoUrl("/hero-bathroom.mp4")}
        poster={posterUrl("/hero-poster.jpg")}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <Image
        src="/hero-poster.jpg"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="hidden object-cover motion-reduce:block"
      />

      {/* Gradient overlay for nav/text legibility */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/50"
      />

      <Image
        src="/award-canadian-choice-2027.png"
        alt="Canadian Choice Award Finalist 2027"
        width={1048}
        height={995}
        priority
        className="absolute right-5 top-24 z-10 h-24 w-auto sm:right-10 sm:top-28 sm:h-32 lg:right-16 lg:h-36"
      />

      <Container className="relative z-10 pb-20 pt-40 sm:pb-28">
        <Image
          src="/logo-mark-transparent.png"
          alt=""
          aria-hidden="true"
          width={1402}
          height={1354}
          className="mb-6 h-12 w-auto sm:h-14"
        />
        <div className="mb-6">
          <Eyebrow tone="light">Renovation Contractor &middot; Canada</Eyebrow>
        </div>
        <h1 className="text-display-1 max-w-3xl text-brand-white">
          Renovations Defined by Detail
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-white/85 sm:text-lg">
          K GROUP delivers residential, commercial, and hospitality renovations across Canada,
          built on clean job sites, close communication, and craftsmanship that holds up.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="/portfolio" variant="primaryOnDark">
            View Our Work
          </Button>
          <Button href="/quote" variant="ghost">
            Request a Quote
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-brand-white/15 pt-6 sm:gap-x-8">
          {descriptors.map((d) => (
            <span key={d} className="text-eyebrow text-brand-white/70">
              {d}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
