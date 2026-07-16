import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "primaryOnDark" | "secondary" | "ghost";

const base =
  "inline-flex min-h-[48px] items-center justify-center gap-2 px-7 text-sm font-medium tracking-wide transition-colors duration-300 rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-black text-brand-white hover:bg-brand-charcoal focus-visible:outline-brand-black",
  // Same role as `primary`, but for use on dark/video backgrounds (hero, closing CTA).
  primaryOnDark:
    "bg-brand-white text-brand-black hover:bg-brand-fog focus-visible:outline-brand-white",
  secondary:
    "bg-transparent text-brand-black border border-brand-black/30 hover:bg-brand-black hover:text-brand-white hover:border-brand-black focus-visible:outline-brand-black",
  ghost:
    "bg-transparent text-brand-white border border-brand-white/50 hover:bg-brand-white hover:text-brand-black focus-visible:outline-brand-white",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  ...rest
}: CommonProps &
  ({ href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className">)) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

export function ButtonEl({
  variant = "primary",
  className,
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}
