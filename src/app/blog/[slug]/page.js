import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Photo from "@/components/shared/Photo";
import JsonLd from "@/components/shared/JsonLd";
import CtaBand from "@/components/shared/CtaBand";
import InlineText from "@/components/blog/InlineText";
import PostCard from "@/components/blog/PostCard";
import { ReadingProgress, CopyLinkButton } from "@/components/blog/ArticleExtras";
import { posts, getPost, getReadingTime } from "@/data/blog";
import { siteConfig, absoluteUrl } from "@/config/site";
import { articleSchema, createMetadata, graph } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import TocSpy from "@/components/blog/TocSpy";
import PageArt from "@/components/art/PageArt";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return createMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

function Block({ block }) {
  switch (block.type) {
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "callout":
      return (
        <aside className="relative !my-10 overflow-hidden rounded-[12px] bg-lavender px-6 py-5 pl-7 text-[1rem] leading-relaxed">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand" />
          {block.title && <p className="mb-1 font-semibold text-ink">{block.title}</p>}
          <p>
            <InlineText text={block.text} />
          </p>
        </aside>
      );
    default:
      return (
        <p>
          <InlineText text={block.text} />
        </p>
      );
  }
}

function Toc({ sections }) {
  return (
    <ol className="space-y-2.5 text-[0.92rem]">
      {sections.map((s, i) => (
        <li key={s.id} className="flex gap-3">
          <span className="font-mono text-xs leading-6 text-muted">{String(i + 1).padStart(2, "0")}</span>
          <a href={`#${s.id}`} className="leading-6 text-ink-soft transition-colors hover:text-accent">
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = absoluteUrl(`/blog/${post.slug}`);
  const related = post.related.map(getPost).filter(Boolean);
  const shareText = encodeURIComponent(post.title);
  const shareUrl = encodeURIComponent(url);
  const updated = post.updatedAt && post.updatedAt !== post.publishedAt;

  return (
    <>
      <ReadingProgress />
      <article>
        <header className="relative bg-paper pt-24 sm:pt-28">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-mist to-paper" />
          <PageArt variant="lines" />
          <div className="container-x relative">
            <Breadcrumbs
              items={[
                { label: "Blog", href: "/blog" },
                { label: post.title, href: `/blog/${post.slug}` },
              ]}
              className="mb-8 max-w-3xl"
            />
            <div className="grid gap-10 pb-12 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                <p className="eyebrow animate-fade">
                  <span className="text-accent">{post.category}</span> · {getReadingTime(post)} min read
                </p>
                <h1 className="mt-5 text-[clamp(2.1rem,4vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.04em] animate-page-in [animation-delay:80ms]">
                  {post.title}
                </h1>
                <p className="lead mt-5 max-w-2xl animate-page-in [animation-delay:180ms]">{post.description}</p>
                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-line pt-5 text-sm text-muted animate-page-in [animation-delay:240ms]">
                  <span className="grid size-10 place-items-center rounded-full bg-ink font-mono text-xs text-paper">NS</span>
                  <span>
                    By{" "}
                    <Link href="/about" rel="author" className="font-medium text-ink underline-offset-4 hover:underline">
                      {post.author}
                    </Link>
                  </span>
                  <span>
                    Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  </span>
                  {updated && (
                    <span>
                      Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                    </span>
                  )}
                </div>
              </div>
              <div className="relative lg:col-span-5">
                <Photo name={post.image} alt={post.imageAlt} ratio="square" priority sizes="(min-width: 1024px) 38vw, 100vw" className="rounded-[16px] shadow-glow max-lg:aspect-[16/10]" />
                <span className="absolute -bottom-3 left-4 rounded-full bg-brand px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-white shadow-glow">
                  {post.sections.length} sections
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="container-x grid gap-12 border-t border-line py-14 sm:py-16 lg:grid-cols-12">
          {/* TOC — sticky on desktop, collapsible on mobile */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <details className="group border-y border-line py-4 lg:hidden">
                <summary className="flex items-center justify-between font-medium">
                  On this page
                  <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
                </summary>
                <nav aria-label="Table of contents (mobile)" className="pt-5">
                  <Toc sections={post.sections} />
                </nav>
              </details>
              <nav aria-label="Table of contents" className="hidden lg:block">
                <p className="eyebrow mb-5">On this page</p>
                <TocSpy sections={post.sections.map(({ id, title }) => ({ id, title }))} />
              </nav>
              <div className="mt-10 hidden border-t border-line pt-6 lg:block">
                <p className="eyebrow mb-4">Share</p>
                <ShareLinks shareText={shareText} shareUrl={shareUrl} url={url} />
              </div>
            </div>
          </aside>

          <div className="lg:col-span-7 lg:col-start-5">
            <div className="article-body">
              {post.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "text-[1.2rem] leading-[1.7] text-ink" : ""}>
                  <InlineText text={p} />
                </p>
              ))}
              {post.sections.map((section) => (
                <Fragment key={section.id}>
                  <h2 id={section.id} className="scroll-mt-28">
                    {section.title}
                  </h2>
                  {section.blocks.map((block, i) => (
                    <Block key={i} block={block} />
                  ))}
                </Fragment>
              ))}
            </div>

            {/* Author box */}
            <div className="mt-16 flex flex-col gap-5 border-y border-line py-8 sm:flex-row sm:items-center">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink font-mono text-sm text-paper">NS</span>
              <div className="flex-1">
                <p className="font-medium">Written by {post.author}</p>
                <p className="mt-1 text-[0.95rem] text-ink-soft">
                  {siteConfig.role} building websites and web applications for businesses, startups and individuals.{" "}
                  <Link href="/about" className="text-accent-deep underline underline-offset-4">
                    More about me
                  </Link>
                </p>
              </div>
            </div>

            <div className="mt-8 lg:hidden">
              <p className="eyebrow mb-4">Share this article</p>
              <ShareLinks shareText={shareText} shareUrl={shareUrl} url={url} />
            </div>

            {post.tags?.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full bg-sand px-3 py-1 text-xs text-ink-soft">
                    #{t}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section-y-sm border-t border-line bg-surface" aria-labelledby="related-heading">
          <div className="container-x">
            <h2 id="related-heading" className="display-sm">
              Keep <span className="accent-serif">reading</span>
            </h2>
            <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <PostCard key={r.slug} post={r} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
      <JsonLd data={graph(articleSchema(post))} />
    </>
  );
}

function ShareLinks({ shareText, shareUrl, url }) {
  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${shareText}%20${shareUrl}` },
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm transition-colors hover:border-ink"
        >
          {l.label}
        </a>
      ))}
      <CopyLinkButton url={url} />
    </div>
  );
}
