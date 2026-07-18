"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/cn";
import { videoUrl, posterUrl } from "@/lib/media";
import { projectVideos, type ProjectVideo } from "@/data/videos";

const offset = ["", "sm:translate-y-8", "sm:translate-y-16", "sm:translate-y-4"];

function PlayGlyph({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex h-12 w-12 items-center justify-center rounded-full border border-brand-white/70 bg-black/30 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110",
        className,
      )}
    >
      <span className="ml-0.5 h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-brand-white" />
    </span>
  );
}

function VideoCard({ video, onOpen }: { video: ProjectVideo; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block aspect-[9/16] w-full overflow-hidden bg-brand-charcoal text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-black"
      aria-label={`Play video: ${video.title}, ${video.category}`}
    >
      <Image
        src={video.poster}
        alt=""
        fill
        sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
      <div className="absolute inset-0 flex items-center justify-center">
        <PlayGlyph />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-eyebrow text-brand-silver/80">{video.category}</p>
        <p className="mt-1 text-sm font-medium text-brand-white">{video.title}</p>
      </div>
    </button>
  );
}

export function VideoGallery() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = projectVideos.find((v) => v.id === activeId) ?? null;

  return (
    <section className="bg-brand-black py-24 sm:py-32">
      <Container wide>
        <SectionHeading
          tone="light"
          eyebrow="Real Project Videos"
          title="Completed work, straight from the field"
          description="Vertical clips from recent K GROUP projects, filmed on site."
        />

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {projectVideos.map((video, i) => (
            <div key={video.id} className={cn(offset[i % offset.length])}>
              <VideoCard video={video} onOpen={() => setActiveId(video.id)} />
            </div>
          ))}
        </div>
      </Container>

      <Lightbox
        open={active !== null}
        onClose={() => setActiveId(null)}
        label={active ? `${active.title} video` : "Project video"}
      >
        {active ? (
          <video
            key={active.id}
            src={videoUrl(active.src)}
            poster={posterUrl(active.poster)}
            className="max-h-[85vh] w-auto max-w-[90vw]"
            style={{ aspectRatio: "9 / 16" }}
            controls
            autoPlay
            muted
            loop
            playsInline
          />
        ) : null}
      </Lightbox>
    </section>
  );
}
