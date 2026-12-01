import { cn } from "@/lib/utils";

/**
 * Server-rendered word-by-word entrance (CSS keyframes, no JS required).
 * Use for above-the-fold headings so the content paints immediately.
 * `lines` is an array of arrays of segments: { t: "text", accent?: bool, className? }.
 */
export default function SplitWords({ lines, baseDelay = 80, step = 55, accentClassName = "accent-serif text-gradient" }) {
  let i = 0;
  return lines.map((line, li) => (
    <span key={li} className="block">
      {line.map((seg, si) =>
        seg.t.split(/(\s+)/).map((w, wi) => {
          if (/^\s+$/.test(w)) return " ";
          if (!w) return null;
          const delay = baseDelay + i++ * step;
          return (
            <span
              key={`${si}-${wi}`}
              className={cn("relative inline-block pb-[0.1em] -mb-[0.1em] align-bottom", !seg.underline && "overflow-hidden")}
            >
              <span
                className={cn("inline-block animate-word", seg.accent && accentClassName, seg.className)}
                style={{ animationDelay: `${delay}ms` }}
              >
                {w}
              </span>
              {seg.underline && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.05em] left-[-4%] h-[0.32em] w-[108%] overflow-visible"
                  fill="none"
                >
                  <path
                    d="M3 15 C 45 5, 95 4, 135 9 S 185 18, 197 8"
                    pathLength="1"
                    stroke="url(#underline-grad)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    className="animate-draw [--len:1] [stroke-dasharray:1]"
                    style={{ animationDelay: `${delay + 500}ms` }}
                  />
                  <defs>
                    <linearGradient id="underline-grad" x1="0" x2="1">
                      <stop offset="0" stopColor="#8757ff" />
                      <stop offset="1" stopColor="#ff776b" />
                    </linearGradient>
                  </defs>
                </svg>
              )}
            </span>
          );
        })
      )}
    </span>
  ));
}
