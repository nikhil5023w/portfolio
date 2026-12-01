import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerNav, serviceNav } from "@/data/navigation";
import { siteConfig, configuredSocials, isConfigured } from "@/config/site";
import { DrawPath } from "@/components/motion/DrawPath";
import Magnetic from "@/components/motion/Magnetic";

export default function Footer() {
  const socials = configuredSocials();
  const year = new Date().getFullYear();
  const emailReady = isConfigured(siteConfig.email);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-40 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(135,87,255,0.12),transparent_65%)]" />
      <div className="container-x pt-16 pb-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[0.82rem] font-medium tracking-[0.22em]">{siteConfig.wordmark}</p>
            <p className="mt-2 text-sm text-muted">{siteConfig.positioning}</p>
            <p className="mt-8 max-w-md text-[1.05rem] leading-relaxed text-ink-soft">{siteConfig.shortIntro}</p>
            <div className="mt-8">
              <p className="eyebrow">Email</p>
              {emailReady ? (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="link-underline mt-2 inline-block text-2xl font-medium tracking-[-0.03em] sm:text-3xl"
                >
                  {siteConfig.email}
                </a>
              ) : (
                <Link href="/contact" className="link-underline mt-2 inline-block text-2xl font-medium tracking-[-0.03em]">
                  Send an enquiry
                </Link>
              )}
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <FooterColumn title="Explore" links={footerNav.explore} />
            <FooterColumn title="Services" links={serviceNav} />
            <div>
              <p className="eyebrow">Connect</p>
              <ul className="mt-5 space-y-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="group inline-flex items-center gap-1 text-[0.95rem] text-ink-soft transition-colors hover:text-ink"
                    >
                      {s.label}
                      <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-50 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
                {isConfigured(siteConfig.phone) && (
                  <li>
                    <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-[0.95rem] text-ink-soft hover:text-ink">
                      {siteConfig.phone}
                    </a>
                  </li>
                )}
                <li>
                  <Link href="/contact" className="text-[0.95rem] text-ink-soft hover:text-ink">
                    Project enquiry
                  </Link>
                </li>
              </ul>
              {siteConfig.location && <p className="mt-6 text-sm text-muted">{siteConfig.location}</p>}
            </div>
          </nav>
        </div>

        <div className="relative mt-16">
          <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute -top-10 left-0 h-16 w-full" fill="none">
            <defs>
              <linearGradient id="foot-grad" x1="0" x2="1">
                <stop offset="0" stopColor="#4563ff" />
                <stop offset="0.5" stopColor="#8757ff" />
                <stop offset="1" stopColor="#ff776b" />
              </linearGradient>
            </defs>
            <DrawPath d="M0 90 C 200 20, 380 120, 600 60 S 980 10, 1200 70" stroke="url(#foot-grad)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" duration={2.4} />
          </svg>
          <div className="flex items-end justify-between gap-6">
            <p
              aria-hidden="true"
              className="select-none whitespace-nowrap text-[clamp(2.75rem,10vw,9.5rem)] font-medium leading-[0.85] tracking-[-0.06em] text-ink"
            >
              Nikhil <span className="accent-serif text-gradient bg-[length:200%_100%] transition-[background-position] duration-1000 hover:bg-right">Singh</span>
            </p>
            <Magnetic className="mb-2 inline-flex shrink-0">
              <a
                href="#main"
                className="group grid size-14 place-items-center rounded-full bg-ink text-paper transition-shadow hover:shadow-glow sm:size-16"
                aria-label="Back to top"
              >
                <ArrowUpRight aria-hidden="true" className="size-5 -rotate-45 transition-transform duration-500 group-hover:-translate-y-1" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="eyebrow">{title}</p>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[0.95rem] text-ink-soft transition-colors hover:text-ink">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
