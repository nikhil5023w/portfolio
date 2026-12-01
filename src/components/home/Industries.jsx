import Photo from "@/components/shared/Photo";
import Rail from "@/components/shared/Rail";
import { Eyebrow } from "@/components/shared/Typography";
import { industries } from "@/data/content";
import RevealWords from "@/components/motion/RevealWords";

/** Horizontal visual story: one tall photographic panel per industry. */
export default function Industries() {
  return (
    <section className="section-y overflow-hidden bg-surface" aria-labelledby="industries-heading">
      <div className="container-x">
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow index="05">Industries</Eyebrow>
            <RevealWords id="industries-heading" text="Built around *your* kind of business" className="display-lg mt-4" />
          </div>
          <p className="max-w-md text-[0.95rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
            Every sector has its own customers, workflows and expectations. Scroll through the industries I design and
            build digital solutions for.
          </p>
        </div>

        <Rail label="Industries" itemClassName="w-[72%] sm:w-[40%] lg:w-[23%]">
          {industries.map((ind, i) => (
            <article key={ind.name} className="group relative aspect-[3/4] overflow-hidden rounded-[12px] bg-ink">
              <Photo
                name={ind.image}
                ratio="fill"
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 40vw, 72vw"
                imgClassName="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div
                className={[
                  "absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-70",
                  ["bg-accent", "bg-violet", "bg-coral"][i % 3],
                ].join(" ")}
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[0.68rem] text-white backdrop-blur">
                {String(i + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-[1.45rem] font-medium leading-tight tracking-[-0.03em]">{ind.name}</h3>
                <p className="mt-2 max-h-0 overflow-hidden text-[0.88rem] leading-snug text-white/85 opacity-0 transition-all duration-500 ease-out-expo group-hover:max-h-24 group-hover:opacity-100 max-lg:max-h-24 max-lg:opacity-100">
                  {ind.text}
                </p>
              </div>
            </article>
          ))}
        </Rail>
      </div>
    </section>
  );
}
