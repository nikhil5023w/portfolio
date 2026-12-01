import ServiceShowcase from "./ServiceShowcase";
import Button from "@/components/shared/Button";
import { Eyebrow } from "@/components/shared/Typography";
import { services } from "@/data/services";
import { images } from "@/data/images";
import { serviceTheme } from "@/data/theme";
import RevealWords from "@/components/motion/RevealWords";

/** Homepage services section: heading strip + interactive showcase. */
export default function ServicesList() {
  const items = services.map((s) => ({
    slug: s.slug,
    number: s.number,
    title: s.title,
    shortTitle: s.shortTitle,
    summary: s.summary,
    features: s.features.items.slice(0, 4),
    image: images[s.hero.image].src,
    alt: images[s.hero.image].alt,
    color: serviceTheme[s.slug].color,
    tint: serviceTheme[s.slug].tint,
  }));

  return (
    <section className="section-y bg-paper" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="03">Services</Eyebrow>
            <RevealWords id="services-heading" text="What I can *build* for you" className="display-lg mt-4" />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
              Six focused services, each with its own page covering the problems it solves, what&apos;s included and
              how the work runs.
            </p>
            <Button href="/services" variant="outline" size="sm">
              Services overview
            </Button>
          </div>
        </div>
        <ServiceShowcase items={items} />
      </div>
    </section>
  );
}
