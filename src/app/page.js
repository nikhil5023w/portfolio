import Hero from "@/components/home/Hero";
import Capabilities from "@/components/home/Capabilities";
import SelectedWork from "@/components/home/SelectedWork";
import ServicesList from "@/components/home/ServicesList";
import WhyMe from "@/components/home/WhyMe";
import Industries from "@/components/home/Industries";
import ProcessPreview from "@/components/home/ProcessPreview";
import AboutPreview from "@/components/home/AboutPreview";
import CtaBand from "@/components/shared/CtaBand";
import StoryLine from "@/components/art/StoryLine";
import WaveDivider from "@/components/art/WaveDivider";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata = createMetadata({
  title: `${siteConfig.name} — Freelance Full Stack & Website Developer`,
  absoluteTitle: true,
  description:
    "Independent full stack developer building business websites, e-commerce stores, booking systems and custom web applications with React, Next.js and Node.js.",
  path: "/",
  image: "sketchWireframe",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <StoryLine>
        <div data-story="Capabilities">
          <Capabilities />
        </div>
        <WaveDivider from="#eee9ff" to="#ffffff" />
        <div data-story="Work">
          <SelectedWork />
        </div>
        <div data-story="Services">
          <ServicesList />
        </div>
        <WaveDivider from="#fafaf7" to="#e8eeff" flip />
        <div data-story="Why me">
          <WhyMe />
        </div>
        <div data-story="Industries">
          <Industries />
        </div>
        <WaveDivider from="#ffffff" to="#fff0e8" />
        <div data-story="Process">
          <ProcessPreview />
        </div>
        <div data-story="About">
          <AboutPreview />
        </div>
      </StoryLine>
      <CtaBand />
    </>
  );
}
