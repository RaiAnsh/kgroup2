import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Nav/footer lockup: the real logo monogram (background-removed from the
 * client's supplied vector logo, logo_03.pdf) plus a live text wordmark, so
 * the type stays sharp at small nav sizes instead of shrinking a raster
 * wordmark.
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
  // Always the client's actual colored mark (grey/black), not a flattened
  // white cutout — even on dark backgrounds, per client preference.
  const markSrc = "/logo-mark-transparent.png";

  return (
    <Link
      href="/"
      aria-label="K GROUP & CO LTD, home"
      className={cn("group inline-flex items-end gap-3", className)}
    >
      <Image
        src={markSrc}
        alt=""
        width={1402}
        height={1354}
        priority={priority}
        className="h-9 w-auto sm:h-10"
      />
      <span
        className={cn(
          "font-display inline translate-y-[1.5px] whitespace-nowrap text-xs font-medium leading-none tracking-[0.05em] sm:text-sm",
          text,
        )}
      >
        K GROUP &amp; CO LTD
      </span>
    </Link>
  );
}
