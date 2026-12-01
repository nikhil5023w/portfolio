import Photo from "@/components/shared/Photo";
import Parallax from "@/components/shared/Parallax";
import Reveal, { Stagger, StaggerItem } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/shared/Typography";
import { reasons } from "@/data/content";
import RevealWords from "@/components/motion/RevealWords";

export default function WhyMe() {
  return (
    <section className="section-y bg-mist" aria-labelledby="why-heading">
      <div className="container-x grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Overlapping composition */}
        <div className="relative lg:col-span-5 lg:sticky lg:top-24">
          <Parallax distance={30} className="aspect-[4/5] w-[88%] overflow-hidden rounded-[12px]">
            <Photo name="meetingLaptop" ratio="fill" sizes="(min-width: 1024px) 36vw, 85vw" />
          </Parallax>
          <div className="absolute bottom-[14%] right-0 w-[44%] border-[6px] border-mist">
            <Photo name="deskPlanning" ratio="square" sizes="(min-width: 1024px) 16vw, 40vw" />
          </div>
          <Reveal className="relative -mt-20 ml-6 max-w-[19rem] rounded-[10px] bg-brand p-6 text-white shadow-glow sm:ml-10">
            <p className="accent-serif text-[1.65rem] leading-[1.15]">
              &ldquo;You talk to the person writing your code.&rdquo;
            </p>
            <p className="mt-4 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-white/75">
              No account managers · no hand-offs
            </p>
          </Reveal>
        </div>

        {/* Reasons */}
        <div className="lg:col-span-7">
          <Eyebrow index="04">Why work with me</Eyebrow>
          <RevealWords id="why-heading" text="Fewer layers. *More care.*" className="display-lg mt-4 max-w-xl" />
          <p className="mt-5 max-w-lg leading-relaxed text-ink-soft">
            An independent developer means the person who scopes your project is the same person who builds it, tests it
            and answers your messages.
          </p>
          <Stagger as="ol" className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <StaggerItem as="li" key={r.title} className="group relative border-t border-line-strong py-5">
                <span aria-hidden="true" className="absolute -top-px left-0 h-px w-0 bg-brand transition-all duration-700 ease-out-expo group-hover:w-full" />
                <div className="flex items-baseline gap-3">
                  <span className={["font-mono text-[0.7rem] text-accent", "font-mono text-[0.7rem] text-violet", "font-mono text-[0.7rem] text-coral"][i % 3]}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-[1.08rem] font-medium tracking-[-0.02em]">{r.title}</h3>
                </div>
                <p className="mt-2 pl-7 text-[0.92rem] leading-relaxed text-ink-soft">{r.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
