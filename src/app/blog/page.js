import PageHero from "@/components/shared/PageHero";
import PostCard from "@/components/blog/PostCard";
import CtaBand from "@/components/shared/CtaBand";
import Reveal from "@/components/shared/Reveal";
import { Eyebrow } from "@/components/shared/Typography";
import { getAllPosts } from "@/data/blog";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blog — Web Development Insights",
  description:
    "Practical articles on business websites, website performance, e-commerce, React and Next.js, custom web applications and online booking systems.",
  path: "/blog",
  image: "stickyPlanning",
});

export default function BlogPage() {
  const all = getAllPosts();
  const [lead, ...rest] = all;
  const side = rest.slice(0, 3);
  const index = rest.slice(3);
  const categories = [...new Set(all.map((p) => p.category))];

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Blog", href: "/blog" }]}
        eyebrow="Journal"
        title="Notes on building *better* websites."
        intro="Plain-English articles for business owners and founders — on planning, performance, e-commerce, frameworks and the decisions that shape a successful web project."
        art="lines"
        tone="bg-mist"
        aside={
          <div className="rounded-[12px] bg-surface p-6 shadow-glow">
            <p className="eyebrow">Topics</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics covered">
              {categories.map((c) => (
                <li key={c} className="rounded-full bg-mist px-3.5 py-1.5 text-sm">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
              {all.length} articles · written by a working full stack developer
            </p>
          </div>
        }
      />

      {/* Magazine spread */}
      <section className="section-y-sm bg-surface" aria-label="Latest articles">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>Latest</Eyebrow>
            <div className="mt-5">
              <PostCard post={lead} variant="lead" priority />
            </div>
          </div>
          <div className="lg:col-span-5">
            <Eyebrow>Also recent</Eyebrow>
            <div className="mt-5 space-y-6">
              {side.map((post, i) => (
                <Reveal key={post.slug} delay={i * 0.06} className="border-t border-line pt-6 first:border-t-0 first:pt-0">
                  <PostCard post={post} variant="side" />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Index list */}
      <section className="section-y-sm bg-paper" aria-labelledby="archive-heading">
        <div className="container-x">
          <div className="flex items-end justify-between border-b border-ink pb-5">
            <h2 id="archive-heading" className="display-sm">
              All <span className="accent-serif">articles</span>
            </h2>
            <span className="eyebrow">{index.length} more</span>
          </div>
          <div>
            {index.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.04}>
                <PostCard post={post} variant="row" index={i + 5} headingLevel="h3" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Questions?"
        title="Rather talk it through *directly?*"
        text="If an article raised questions about your own project, send me a message. I'm happy to give honest, practical advice."
      />
    </>
  );
}
