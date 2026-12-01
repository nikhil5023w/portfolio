import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Small live-status pill. Edit the label/state in src/config/site.js. */
export default function Availability({ className }) {
  const { open, label } = siteConfig.availability;
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1.5 pl-3 pr-4 text-[0.8rem] text-ink-soft",
        className
      )}
    >
      <span className="relative flex size-2">
        {open && <span className="absolute inset-0 rounded-full bg-success animate-ping-soft" />}
        <span className={cn("relative size-2 rounded-full", open ? "bg-success" : "bg-muted")} />
      </span>
      {open ? label : "Currently booked — enquiries still welcome"}
    </p>
  );
}
