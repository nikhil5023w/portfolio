import { Fragment } from "react";
import ProjectShowcase, { ProjectFeature, ProjectTile } from "@/components/projects/ProjectShowcase";
import Button from "@/components/shared/Button";
import Rail from "@/components/shared/Rail";
import RevealWords from "@/components/motion/RevealWords";
import RowConnector from "@/components/art/RowConnector";
import { Eyebrow } from "@/components/shared/Typography";
import { getFeaturedProjects, projects } from "@/data/projects";

/**
 * Project showcase: cinematic lead → alternating editorial rows joined by
 * drawn connectors → horizontal rail of further concepts.
 */
export default function SelectedWork() {
  const featured = getFeaturedProjects();
  const [lead, ...rows] = featured.slice(0, 4);
  const more = projects.filter((p) => !featured.slice(0, 4).includes(p));
  const chain = [lead, ...rows];

  return (
    <section className="section-y bg-surface" aria-labelledby="work-heading">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-6">
          <div>
            <Eyebrow index="02">Selected work</Eyebrow>
            <RevealWords id="work-heading" text="Concepts built to show *how I think.*" className="display-lg mt-4" />
          </div>
          <p className="max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
            Self-initiated product concepts across eight industries — clearly labelled, never passed off as client work.
          </p>
        </div>

        <div className="mt-10 sm:mt-14">
          <ProjectFeature project={lead} />
        </div>

        <div className="mt-16 space-y-16 sm:mt-20 lg:space-y-0">
          {rows.map((p, i) => (
            <Fragment key={p.slug}>
              <RowConnector flip={i % 2 === 1} from={chain[i].mockup.accent} to={p.mockup.accent} className="mb-6" />
              <div data-flip={i % 2 === 0 ? "true" : "false"}>
                <ProjectShowcase project={p} index={i + 1} />
              </div>
            </Fragment>
          ))}
        </div>

        <div className="mt-24 border-t border-line pt-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h3 className="display-sm">
              More <span className="accent-serif text-gradient">concepts</span>
            </h3>
            <Button href="/projects" variant="outline" size="sm">
              All {projects.length} projects
            </Button>
          </div>
          <Rail label="More concept projects" itemClassName="w-[82%] sm:w-[46%] lg:w-[31%]">
            {more.map((p) => (
              <ProjectTile key={p.slug} project={p} />
            ))}
          </Rail>
        </div>
      </div>
    </section>
  );
}
