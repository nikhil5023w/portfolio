import PageHero from "./PageHero";
import { formatDate } from "@/lib/utils";

/**
 * Simple long-form legal layout with a section index.
 * `sections`: [{ id, title, body: [string] }]
 */
export default function LegalPage({ title, intro, updated, sections, path, label }) {
  return (
    <>
      <PageHero breadcrumbs={[{ label, href: path }]} eyebrow="Legal" title={title} intro={intro} art="grid" />
      <section className="pb-24 sm:pb-32">
        <div className="container-x grid gap-12 border-t border-line pt-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">
                Last updated <time dateTime={updated}>{formatDate(updated)}</time>
              </p>
              <nav aria-label="Sections" className="mt-6 hidden lg:block">
                <ol className="space-y-2 text-sm">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="text-ink-soft hover:text-accent">
                        {i + 1}. {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>
          <div className="article-body lg:col-span-7 lg:col-start-5">
            {sections.map((s, i) => (
              <div key={s.id} className="first:[&>h2]:mt-0">
                <h2 id={s.id} className="scroll-mt-28">
                  {i + 1}. {s.title}
                </h2>
                {s.body.map((p, j) => (
                  <p key={j} className="mt-4">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
