import { cn, splitAccent } from "@/lib/utils";

/** Renders "*word*" segments in the italic serif accent face. */
export function AccentText({ text, accentClassName }) {
  return splitAccent(text).map((part, i) =>
    part.accent ? (
      <span key={i} className={cn("accent-serif", accentClassName)}>
        {part.text}
      </span>
    ) : (
      <span key={i}>{part.text}</span>
    )
  );
}

/** Small mono label with an index number, e.g. "(02) Selected work". */
export function Eyebrow({ children, index, className }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", className)}>
      {index && <span className="text-accent">({index})</span>}
      <span>{children}</span>
    </p>
  );
}

/**
 * Standard section header: eyebrow, large heading, optional intro on the right.
 * `layout="split"` puts the intro beside the heading on large screens.
 */
export function SectionHeading({
  eyebrow,
  index,
  title,
  intro,
  as: Tag = "h2",
  layout = "split",
  size = "lg",
  id,
  className,
}) {
  const sizeClass = size === "lg" ? "display-lg" : "display-md";
  return (
    <div
      className={cn(
        layout === "split" ? "grid gap-8 lg:grid-cols-12 lg:items-end" : "max-w-3xl",
        className
      )}
    >
      <div className={layout === "split" ? "lg:col-span-7" : ""}>
        {eyebrow && <Eyebrow index={index}>{eyebrow}</Eyebrow>}
        <Tag id={id} className={cn(sizeClass, "mt-5")}>
          <AccentText text={title} />
        </Tag>
      </div>
      {intro && (
        <p className={cn("lead", layout === "split" ? "lg:col-span-5 lg:pb-2" : "mt-6")}>{intro}</p>
      )}
    </div>
  );
}
