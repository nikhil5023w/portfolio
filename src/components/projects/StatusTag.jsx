import { cn } from "@/lib/utils";

/** Honest project labelling — concept work is always marked as such. */
export default function StatusTag({ status, className }) {
  const concept = /concept|self-initiated/i.test(status);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.12em]",
        concept ? "border-ink/10 bg-surface/90 text-ink-soft" : "border-success/20 bg-surface text-success",
        className
      )}
    >
      <span className={cn("size-1.5 rounded-full", concept ? "bg-accent" : "bg-success")} />
      {status}
    </span>
  );
}
