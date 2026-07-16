import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  className,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden
        className={cn(
          "h-[6px] w-[6px] rotate-45",
          tone === "dark" ? "bg-brand-black" : "bg-brand-white",
        )}
      />
      <span
        className={cn(
          "text-eyebrow",
          tone === "dark" ? "text-brand-graphite" : "text-brand-white/90",
          className,
        )}
      >
        {children}
      </span>
    </div>
  );
}
