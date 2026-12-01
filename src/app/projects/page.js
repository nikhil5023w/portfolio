import { Info } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import CtaBand from "@/components/shared/CtaBand";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import ProjectFilter from "@/components/projects/ProjectFilter";
import ProjectMockup from "@/components/projects/ProjectMockup";
import { projects, PROJECT_CATEGORIES, getProject } from "@/data/projects";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Projects & Concept Work",
  description:
    "Website and web application concepts by Nikhil Singh — real estate, healthcare booking, e-commerce, hotel booking, SaaS dashboards, education and events.",
  path: "/projects",
  image: "analyticsLaptop",
});

export default function ProjectsPage() {
  const industries = new Set(projects.map((p) => p.industry)).size;
  const stack = [getProject("shopora"), getProject("medbook"), getProject("learnspace")];

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Projects", href: "/projects" }]}
        eyebrow="Projects"
        title="Ideas, *designed* and engineered."
        intro="Self-initiated product concepts across real industries. Each starts from real-world problems in that sector and works through the features, data and architecture needed to solve them."
        art="nodes"
        aside={
          <div className="relative h-[19rem] sm:h-[22rem]" aria-hidden="true">
            {stack.map((p, i) => (
              <div
                key={p.slug}
                className="absolute w-[78%] transition-transform duration-700 ease-out-expo hover:-translate-y-2"
                style={{ top: `${i * 22}%`, left: `${i * 11}%`, zIndex: i }}
              >
                <ProjectMockup project={p} />
              </div>
            ))}
          </div>
        }
        meta={[
          ["Projects", String(projects.length)],
          ["Industries", String(industries)],
          ["Type", "Concept / self-initiated"],
          ["Stack", "React · Next · Node"],
        ]}
      />

      <section className="section-y-sm bg-surface" aria-label="Project gallery">
        <div className="container-x">
          <div className="mb-8 flex gap-4 border-l-2 border-accent bg-mist p-5">
            <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
            <p className="text-sm leading-relaxed text-ink-soft">
              <strong className="font-medium text-ink">A note on honesty:</strong> these are concept projects, not client
              work. They show how I approach problems — they don&apos;t claim real clients, live sites or business
              results.
            </p>
          </div>
          <ProjectFilter
            categories={PROJECT_CATEGORIES}
            itemCategories={projects.map((p) => p.category)}
            itemAccents={projects.map((p) => p.mockup.accent)}
          >
            {projects.map((p, i) => (
              <ProjectShowcase key={p.slug} project={p} index={i} headingLevel="h2" priority={i === 0} />
            ))}
          </ProjectFilter>
        </div>
      </section>

      <CtaBand
        eyebrow="Your project here"
        title="Want to see *your* idea on this page?"
        text="If one of these concepts is close to what you need, I can build the real thing for you — shaped around your business, content and customers."
      />
    </>
  );
}
