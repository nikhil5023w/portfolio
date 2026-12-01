"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { mainNav, serviceNav } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import Magnetic from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1];

export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef(null);

  // Solid background after leaving the top; hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 320 && y > prev && !menuOpen);
  });

  // Close menus on route change (adjusting state during render, per React docs).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
  }

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const openServices = () => {
    clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServicesSoon = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  };

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-ink px-4 py-2 text-sm text-paper focus:translate-y-0"
      >
        Skip to content
      </a>

      <motion.header
        initial={false}
        animate={{ y: hidden && !menuOpen ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "transition-[background-color,border-color,backdrop-filter] duration-500",
            scrolled || menuOpen
              ? "border-b border-line bg-paper/90 backdrop-blur-md"
              : "border-b border-transparent bg-transparent"
          )}
        >
          <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
            <Link
              href="/"
              className="relative z-10 flex items-center font-mono text-[0.82rem] font-medium tracking-[0.22em] text-ink"
              aria-label={`${siteConfig.name} — home`}
            >
              <span className="flex overflow-hidden" aria-hidden="true">
                {siteConfig.wordmark.split("").map((ch, i) => (
                  <span key={i} className="inline-block animate-word" style={{ animationDelay: `${i * 35}ms` }}>
                    {ch === " " ? " " : ch}
                  </span>
                ))}
              </span>
              <span className="ml-2 inline-block size-1.5 rounded-full bg-brand align-middle animate-fade [animation-delay:500ms]" aria-hidden="true" />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {mainNav.map((item, idx) =>
                  item.hasDropdown ? (
                    <li
                      key={item.href}
                      className="relative animate-page-in"
                      style={{ animationDelay: `${150 + idx * 50}ms` }}
                      onMouseEnter={openServices}
                      onMouseLeave={closeServicesSoon}
                    >
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          className={cn(
                            "rounded-full py-2 pl-3.5 pr-1 text-[0.92rem] transition-colors",
                            isActive(item.href) ? "text-ink" : "text-ink-soft hover:text-ink"
                          )}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={servicesOpen}
                          aria-controls="services-menu"
                          aria-label="Show services"
                          onClick={() => setServicesOpen((v) => !v)}
                          onKeyDown={(e) => e.key === "Escape" && setServicesOpen(false)}
                          className="grid size-7 place-items-center rounded-full text-ink-soft hover:text-ink"
                        >
                          <ChevronDown
                            aria-hidden="true"
                            className={cn("size-3.5 transition-transform duration-300", servicesOpen && "rotate-180")}
                          />
                        </button>
                      </div>
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            id="services-menu"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3"
                            onKeyDown={(e) => e.key === "Escape" && setServicesOpen(false)}
                          >
                            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-line bg-line shadow-[0_24px_60px_-28px_rgba(23,23,23,0.35)]">
                              {serviceNav.map((s) => (
                                <Link
                                  key={s.href}
                                  href={s.href}
                                  className="group bg-surface p-5 transition-colors hover:bg-paper"
                                >
                                  <span className="flex items-center justify-between text-[0.95rem] font-medium text-ink">
                                    {s.label}
                                    <ArrowUpRight
                                      aria-hidden="true"
                                      className="size-4 text-muted transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                  </span>
                                  <span className="mt-1 block text-[0.82rem] text-muted">{s.note}</span>
                                </Link>
                              ))}
                              <Link
                                href="/services"
                                className="col-span-2 flex items-center justify-between bg-sand px-5 py-3.5 text-sm text-ink-soft transition-colors hover:text-ink"
                              >
                                All services overview
                                <ArrowUpRight aria-hidden="true" className="size-4" />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  ) : (
                    <li key={item.href} className="animate-page-in" style={{ animationDelay: `${150 + idx * 50}ms` }}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "relative rounded-full px-3.5 py-2 text-[0.92rem] transition-colors",
                          isActive(item.href) ? "text-ink" : "text-ink-soft hover:text-ink"
                        )}
                      >
                        {item.label}
                        {isActive(item.href) && (
                          <motion.span
                            layoutId="nav-indicator"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-brand"
                          />
                        )}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <Magnetic className="hidden sm:inline-flex">
                <Link
                  href="/contact"
                  className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-ink px-5 text-[0.9rem] font-medium text-paper transition-shadow duration-300 hover:shadow-glow"
                >
                  <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-brand transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
                  <span className="relative">Start a Project</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="relative size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45"
                  />
                </Link>
              </Magnetic>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="relative z-10 grid size-11 place-items-center rounded-full border border-line-strong bg-surface text-ink lg:hidden"
              >
                {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} isActive={isActive} onNavigate={() => setMenuOpen(false)} />
    </>
  );
}

function MobileMenu({ open, isActive, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="fixed inset-0 z-40 overflow-y-auto bg-paper lg:hidden"
        >
          <div className="container-x flex min-h-full flex-col pb-8 pt-28">
            <nav aria-label="Mobile">
              <ul>
                {mainNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.05 }}
                    className="border-b border-line"
                  >
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex items-baseline justify-between py-4"
                    >
                      <span
                        className={cn(
                          "text-[2rem] font-medium leading-none tracking-[-0.035em]",
                          isActive(item.href) ? "text-accent" : "text-ink"
                        )}
                      >
                        {item.label}
                      </span>
                      <span className="eyebrow">0{i + 1}</span>
                    </Link>
                    {item.hasDropdown && (
                      <ul className="grid grid-cols-2 gap-x-4 gap-y-2 pb-5">
                        {serviceNav.map((s) => (
                          <li key={s.href}>
                            <Link href={s.href} onClick={onNavigate} className="text-[0.92rem] text-ink-soft">
                              {s.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-auto pt-10"
            >
              <Link
                href="/contact"
                onClick={onNavigate}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-base font-medium text-paper"
              >
                Start a Project <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <p className="mt-4 text-center text-sm text-muted">{siteConfig.availability.label}</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
