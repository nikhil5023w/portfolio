import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-ink text-paper hover:shadow-glow",
  brand: "bg-brand bg-[length:200%_100%] text-white shadow-glow hover:animate-gradient",
  accent: "bg-accent text-white hover:bg-ink",
  outline: "moving-border border border-line-strong bg-paper text-ink hover:border-transparent",
  light: "bg-surface text-ink hover:bg-ink hover:text-paper",
  outlineLight: "border border-white/40 text-white hover:border-white hover:bg-white/10",
};

const sizes = {
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-7 text-base",
  sm: "h-10 px-4 text-sm",
};

/** Arrow that slides out diagonally while a fresh one slides in. */
function SwapArrow() {
  return (
    <span aria-hidden="true" className="relative grid size-4 overflow-hidden">
      <ArrowUpRight className="col-start-1 row-start-1 size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-4 group-hover:translate-x-4" />
      <ArrowUpRight className="col-start-1 row-start-1 size-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}

/**
 * Pill button rendered as a Next.js Link (or <a> for external / mailto).
 * Magnetic on fine pointers; arrow swaps on hover.
 */
export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  magnetic = true,
  className,
  external = false,
  ...rest
}) {
  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow] duration-300 ease-out-expo whitespace-nowrap active:scale-[0.97]",
    variants[variant],
    sizes[size],
    className
  );
  const content = (
    <>
      <span>{children}</span>
      {arrow && <SwapArrow />}
    </>
  );

  const isRaw = external || href.startsWith("mailto:") || href.startsWith("tel:");
  const el = isRaw ? (
    <a href={href} className={classes} {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...rest}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );

  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

/** Understated text link with an arrow — for secondary actions. */
export function ArrowLink({ href, children, className }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-1.5 font-medium text-ink", className)}>
      <span className="link-underline">{children}</span>
      <SwapArrow />
    </Link>
  );
}
