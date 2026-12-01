import Breadcrumbs from "./Breadcrumbs";
import Photo from "./Photo";
import { Eyebrow } from "./Typography";
import SplitWords from "@/components/motion/SplitWords";
import PageArt from "@/components/art/PageArt";
import { splitAccent, cn } from "@/lib/utils";

/**
 * Inner-page hero — compact split composition with its own SVG motif (`art`)
 * and colour tone (`tone`). Left: eyebrow, word-by-word heading (CSS, no JS
 * needed), intro, actions. Right: an overlapping photo pair (`images`) with
 * clip-path reveals, or a custom `aside`. Optional `meta` strip below.
 */
export default function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  intro,
  children,
  aside,
  images,
  meta,
  art = "orbit",
  tone = "bg-paper",
  style,
  badge,
  className,
}) {
  const hasVisual = aside || images?.length;
  const segments = splitAccent(title).map((p) => ({ t: p.text, accent: p.accent }));
  return (
    <section className={cn("relative overflow-hidden pt-24 sm:pt-28", tone, className)} style={style}>
      <PageArt variant={art} />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(135,87,255,0.14),transparent_65%)]" />
      <div className="container-x relative">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8 animate-fade" />}
        <div className={cn("grid gap-10 pb-12 sm:pb-14", hasVisual && "lg:grid-cols-12 lg:items-center lg:gap-12")}>
          <div className={hasVisual ? "lg:col-span-7" : "max-w-4xl"}>
            {eyebrow && <Eyebrow className="animate-fade">{eyebrow}</Eyebrow>}
            <h1 className="display-lg mt-5">
              <SplitWords lines={[segments]} baseDelay={60} step={45} />
            </h1>
            {intro && <p className="lead mt-6 max-w-2xl animate-page-in [animation-delay:350ms]">{intro}</p>}
            {children && <div className="mt-8 animate-page-in [animation-delay:450ms]">{children}</div>}
          </div>

          {aside && <div className="relative lg:col-span-5 animate-page-in [animation-delay:400ms]">{aside}</div>}

          {!aside && images?.length > 0 && (
            <div className="relative h-[20rem] sm:h-[24rem] lg:col-span-5 lg:h-[26rem]">
              <div className="absolute right-0 top-0 h-[86%] w-[78%] overflow-hidden rounded-[12px] shadow-glow animate-[clip-down_1.2s_var(--ease-out-expo)_both] [animation-delay:200ms]">
                <Photo name={images[0]} ratio="fill" priority sizes="(min-width: 1024px) 34vw, 80vw" />
              </div>
              {images[1] && (
                <div className="absolute bottom-0 left-0 w-[46%] overflow-hidden rounded-[12px] border-[6px] border-paper shadow-[0_30px_60px_-30px_rgba(25,25,25,0.4)] animate-[clip-up_1.2s_var(--ease-out-expo)_both] [animation-delay:450ms]">
                  <Photo name={images[1]} ratio="portrait" sizes="(min-width: 1024px) 16vw, 40vw" />
                </div>
              )}
              {badge ? (
                <div className="absolute -left-4 top-2 w-[44%] rounded-[12px] bg-surface/95 p-3 shadow-glow backdrop-blur animate-page-in [animation-delay:700ms]">
                  {badge}
                </div>
              ) : (
                <span aria-hidden="true" className="absolute -left-3 top-8 size-6 rounded-full bg-coral animate-float" />
              )}
            </div>
          )}
        </div>

        {meta?.length > 0 && (
          <dl className="grid grid-cols-2 border-t border-ink/15 sm:grid-cols-4">
            {meta.map(([k, v], i) => (
              <div
                key={k}
                className="animate-page-in border-line py-4 pr-4 max-sm:odd:border-r max-sm:[&:nth-child(-n+2)]:border-b sm:border-r sm:px-4 sm:first:pl-0 sm:last:border-r-0"
                style={{ animationDelay: `${500 + i * 70}ms` }}
              >
                <dt className="eyebrow flex items-center gap-1.5 !text-[0.62rem]">
                  <span className={cn("size-1.5 rounded-full", ["bg-accent", "bg-violet", "bg-coral"][i % 3])} />
                  {k}
                </dt>
                <dd className="mt-1 text-[0.92rem] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
