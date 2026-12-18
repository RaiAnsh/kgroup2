import Image from "next/image";
import { cn } from "@/lib/cn";

// Nominee first so it stacks above (hero) / leads (footer) the finalist badge.
const badges = [
  {
    src: "/award-canadian-choice-nominee-2027.png",
    alt: "Canadian Choice Award Nominee 2027",
    width: 1060,
    height: 1005,
  },
  {
    src: "/award-canadian-choice-2027.png",
    alt: "Canadian Choice Award Finalist 2027",
    width: 1048,
    height: 995,
  },
] as const;

export function AwardBadges({
  className,
  imageClassName,
}: {
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={cn("flex", className)}>
      {badges.map((badge) => (
        <Image
          key={badge.src}
          src={badge.src}
          alt={badge.alt}
          width={badge.width}
          height={badge.height}
          className={cn("w-auto", imageClassName)}
        />
      ))}
    </div>
  );
}
