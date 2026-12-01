import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Photo from "@/components/shared/Photo";
import { formatDate, cn } from "@/lib/utils";
import { getReadingTime } from "@/data/blog";

const CATEGORY_COLORS = {
  Strategy: "#4563ff",
  Development: "#8757ff",
  Performance: "#ff776b",
  "E-commerce": "#ff776b",
  Planning: "#4563ff",
  "Web Applications": "#8757ff",
};

function Meta({ post, light = false }) {
  return (
    <p className={cn("eyebrow flex flex-wrap gap-x-3 !text-[0.64rem]", light && "!text-white/70")}>
      <span
        className="rounded-full px-2 py-0.5"
        style={light ? { color: "white" } : { color: CATEGORY_COLORS[post.category] || "#4563ff", background: `${CATEGORY_COLORS[post.category] || "#4563ff"}14` }}
      >
        {post.category}
      </span>
      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, { day: "numeric", month: "short", year: "numeric" })}</time>
      <span>{getReadingTime(post)} min read</span>
    </p>
  );
}

/**
 * Article teaser in four compositions:
 *  - "lead":    large image with overlapping title panel (magazine cover)
 *  - "side":    horizontal thumbnail + text (sidebar stack)
 *  - "row":     numbered index row with hover thumbnail
 *  - default:   image above text
 */
export default function PostCard({ post, variant = "default", index, headingLevel = "h2", priority = false }) {
  const Heading = headingLevel;
  const href = `/blog/${post.slug}`;

  if (variant === "lead") {
    return (
      <article className="group relative">
        <Link href={href} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
          <Photo
            name={post.image}
            alt={post.imageAlt}
            ratio="wide"
            priority={priority}
            sizes="(min-width: 1024px) 58vw, 100vw"
            imgClassName="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105"
          />
        </Link>
        <div className="relative z-10 -mt-14 mr-4 overflow-hidden rounded-[14px] bg-surface p-6 shadow-glow sm:-mt-20 sm:mr-16 sm:p-8">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
          <Meta post={post} />
          <Heading className="mt-3 text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.08] tracking-[-0.035em]">
            <Link href={href} className="transition-colors group-hover:text-accent">
              {post.title}
            </Link>
          </Heading>
          <p className="mt-3 leading-relaxed text-ink-soft">{post.excerpt}</p>
        </div>
      </article>
    );
  }

  if (variant === "side") {
    return (
      <article className="group grid grid-cols-[7.5rem_1fr] gap-4 sm:grid-cols-[10rem_1fr]">
        <Link href={href} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
          <Photo
            name={post.image}
            alt={post.imageAlt}
            ratio="square"
            sizes="10rem"
            imgClassName="transition-transform duration-700 ease-out-expo group-hover:scale-110"
          />
        </Link>
        <div>
          <Meta post={post} />
          <Heading className="mt-2 text-[1.12rem] font-medium leading-snug tracking-[-0.02em]">
            <Link href={href} className="transition-colors group-hover:text-accent">
              {post.title}
            </Link>
          </Heading>
          <p className="mt-1.5 line-clamp-2 text-[0.88rem] leading-relaxed text-ink-soft">{post.excerpt}</p>
        </div>
      </article>
    );
  }

  if (variant === "row") {
    return (
      <article className="group">
        <Link href={href} className="relative isolate grid items-center gap-x-6 gap-y-2 overflow-hidden border-b border-line py-6 sm:grid-cols-[3rem_1fr_auto] lg:grid-cols-[3rem_1fr_14rem_9rem_2.75rem]">
          <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 bg-lavender transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
          <span className="pl-2 font-mono text-sm text-muted transition-colors group-hover:text-violet">
            {String(index).padStart(2, "0")}
          </span>
          <div>
            <Heading className="text-[1.3rem] font-medium leading-snug tracking-[-0.025em] transition-colors group-hover:text-accent sm:text-[1.5rem]">
              {post.title}
            </Heading>
            <p className="mt-1 max-w-xl text-[0.9rem] text-ink-soft lg:hidden">{post.excerpt}</p>
          </div>
          <div className="hidden lg:block">
            <Meta post={post} />
          </div>
          <div className="hidden overflow-hidden lg:block">
            <Photo
              name={post.image}
              alt=""
              ratio="landscape"
              sizes="9rem"
              imgClassName="grayscale transition-all duration-700 ease-out-expo group-hover:scale-110 group-hover:grayscale-0"
            />
          </div>
          <span className="hidden size-11 place-items-center rounded-full border border-line-strong transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:grid">
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </span>
        </Link>
      </article>
    );
  }

  return (
    <article className="group">
      <Link href={href} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Photo
          name={post.image}
          alt={post.imageAlt}
          ratio="landscape"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          imgClassName="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105"
        />
      </Link>
      <div className="mt-5">
        <Meta post={post} />
        <Heading className="mt-3 text-[1.3rem] font-medium leading-snug tracking-[-0.025em]">
          <Link href={href} className="transition-colors group-hover:text-accent">
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft">{post.excerpt}</p>
      </div>
    </article>
  );
}
