import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbSchema, graph } from "@/lib/seo";
import { cn } from "@/lib/utils";

/**
 * Visible breadcrumb trail + BreadcrumbList structured data.
 * `items` excludes Home — it's added automatically.
 */
export default function Breadcrumbs({ items, className }) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("eyebrow", className)}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {trail.map((item, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-ink">
                    {item.label}
                  </span>
                ) : (
                  <>
                    <Link href={item.href} className="transition-colors hover:text-ink">
                      {item.label}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={graph(breadcrumbSchema(trail))} />
    </>
  );
}
