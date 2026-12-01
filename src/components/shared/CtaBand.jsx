import Button from "./Button";
import Photo from "./Photo";
import Reveal from "./Reveal";
import RevealWords from "@/components/motion/RevealWords";
import { DrawPath, PopIn } from "@/components/motion/DrawPath";
import { siteConfig, isConfigured } from "@/config/site";

/**
 * Closing call to action — the bold, colourful moment on every page.
 * Animated brand gradient, drawn SVG curves and orbiting dots, magnetic buttons.
 */
export default function CtaBand({
  eyebrow = "Start a project",
  title = "Have an idea? Let's turn it into *something real.*",
  text = "Tell me what you're planning — a new website, an online store, a booking system or a custom tool. I'll reply with honest thoughts on scope, approach and next steps.",
  image = "whiteArchitecture",
  secondaryImage = "windowWorkspace",
}) {
  const emailReady = isConfigured(siteConfig.email);
  return (
    <section className="relative overflow-hidden bg-brand text-white" aria-label="Start a project">
      {/* SVG art layer */}
      <svg aria-hidden="true" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 size-full" fill="none">
        <DrawPath d="M-20 420 C 240 300, 420 520, 700 380 S 1160 120, 1460 220" stroke="white" strokeOpacity="0.35" strokeWidth="1.5" duration={2.4} />
        <DrawPath d="M-20 120 C 260 40, 520 220, 820 120 S 1220 40, 1460 90" stroke="white" strokeOpacity="0.18" strokeWidth="1" duration={2.8} delay={0.3} />
        <circle cx="1180" cy="260" r="210" stroke="white" strokeOpacity="0.12" />
        <circle cx="1180" cy="260" r="140" stroke="white" strokeOpacity="0.1" strokeDasharray="3 8" className="animate-spin-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
        <PopIn cx="1320" cy="140" r="6" fill="white" delay={1.2} />
        <PopIn cx="1000" cy="420" r="4" fill="#fff0e8" delay={1.4} />
        <PopIn cx="140" cy="380" r="5" fill="#eee9ff" delay={1.6} />
      </svg>

      <div className="container-x relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-white/75">→ {eyebrow}</p>
          <RevealWords text={title} className="display-lg mt-5 max-w-2xl" accentClassName="accent-serif" />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/90">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="light" size="lg">
                Start a Project
              </Button>
              <Button
                href={emailReady ? `mailto:${siteConfig.email}` : "/contact#contact-details"}
                variant="outlineLight"
                size="lg"
                arrow={false}
              >
                Contact Me
              </Button>
            </div>
            <p className="mt-6 text-sm text-white/75">{siteConfig.responseTime}</p>
          </Reveal>
        </div>
        <div className="relative hidden h-[22rem] lg:col-span-5 lg:block">
          <Reveal className="absolute right-0 top-0 h-[85%] w-[62%] overflow-hidden rounded-[12px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]">
            <Photo name={image} ratio="fill" sizes="25vw" />
          </Reveal>
          <Reveal delay={0.15} className="absolute bottom-0 left-0 w-[52%] animate-float overflow-hidden rounded-[12px] border-[6px] border-white/80 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]">
            <Photo name={secondaryImage} ratio="landscape" sizes="20vw" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
