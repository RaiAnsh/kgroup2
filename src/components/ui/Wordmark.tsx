import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Nav/footer lockup: the real logo monogram (background-removed from the
 * client's supplied logo.png) plus a live text wordmark, so the type stays
 * sharp at small nav sizes instead of shrinking a raster wordmark.
 */
export function Wordmark({
  tone = "dark",
  priority = false,
  className,
}: {
  tone?: "dark" | "light";
  priority?: boolean;
  className?: string;
}) {
  const text = tone === "dark" ? "text-brand-black" : "text-brand-white";
  const markSrc = tone === "dark" ? "/logo-mark-transparent.png" : "/logo-mark-white.png";

  return (
    <Link
      href="/"
      aria-label="K Group & Co Ltd — home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <Image
        src={markSrc}
        alt=""
        width={687}
        height={575}
        priority={priority}
        className="h-9 w-auto sm:h-10"
      />
      <span
        className={cn(
          "font-display hidden whitespace-nowrap text-sm font-medium tracking-[0.2em] sm:inline",
          text,
        )}
      >
        K GROUP &amp; CO LTD
      </span>
    </Link>
  );
}
