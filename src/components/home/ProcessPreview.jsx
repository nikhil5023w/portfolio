import Photo from "@/components/shared/Photo";
import Button from "@/components/shared/Button";
import RevealWords from "@/components/motion/RevealWords";
import ProcessTrack from "@/components/art/ProcessTrack";
import { ImageReveal } from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/shared/Typography";
import { processSteps } from "@/data/content";

/** Homepage process: heading + photo strip, then the scroll-drawn six-stage track. */
export default function ProcessPreview() {
  const steps = processSteps.map(({ number, title, short, deliverables }) => ({ number, title, short, deliverables }));
  return (
    <section className="section-y bg-peach" aria-labelledby="process-heading">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <Eyebrow index="06">Process</Eyebrow>
            <RevealWords id="process-heading" text="A clear path from *idea* to launch." className="display-lg mt-4" />
            <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
              Six steps, agreed up front, so you always know what&apos;s happening, what&apos;s next and what I need from
              you.
            </p>
            <div className="mt-7">
              <Button href="/process" variant="primary" size="sm">
                See the full process
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:col-span-7">
            {["writingNotes", "wireframeWall", "developerDesk"].map((img, i) => (
              <ImageReveal key={img} delay={i * 0.12} className={i === 0 ? "mt-10" : i === 2 ? "mt-5" : ""}>
                <Photo name={img} ratio="tall" sizes="(min-width: 1024px) 18vw, 33vw" className="rounded-[10px]" />
              </ImageReveal>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <ProcessTrack steps={steps} />
        </div>
      </div>
    </section>
  );
}
