import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import bg from "../assets/images/hero-bg.webp";
import bgmobile from "../assets/images/mobile2.webp";
import StarBorder from "./StarBorder";
import { LazyLoadImage } from "react-lazy-load-image-component";
// Cube Component
const Cube = ({ size = 80, left = 0, delay = 0 }) => {
  const face = {
    position: "absolute",
    width: `${size}px`,
    height: `${size}px`,
  };

  return (
    <motion.div
      initial={{ x: -100, y: -200, rotate: -45 }}
      animate={{ x: left, y: "80vh", rotate: 10 }}
      transition={{
        delay,
        duration: 6,
        type: "spring",
        bounce: 0.4,
        ease: "easeOut",
      }}
      className="absolute"
      style={{ top: 0 }}
    >
      <div
        className="relative"
        style={{
          width: size,
          height: size,
          transformStyle: "preserve-3d",
          transform: "rotateX(20deg) rotateY(-45deg)",
        }}
      >
        <div
          style={{
            ...face,
            backgroundColor: "#F2F2F2",
            transform: `translateZ(${size / 2}px)`,
          }}
        />
        <div
          style={{
            ...face,
            backgroundColor: "#EAE4D5",
            transform: `rotateY(90deg) translateZ(${size / 2}px)`,
          }}
        />
        <div
          style={{
            ...face,
            backgroundColor: "#B6B09F",
            transform: `rotateX(-90deg) translateZ(${size / 2}px)`,
          }}
        />
      </div>
    </motion.div>
  );
};

export default function Hero() {
  const [cubeSizes, setCubeSizes] = useState({ small: 30, large: 50 });

  useEffect(() => {
    const updateSizes = () => {
      const width = window.innerWidth;
      if (width < 640) {
        // Mobile
        setCubeSizes({ small: 30, large: 45 });
      } else if (width < 1024) {
        // Tablet
        setCubeSizes({ small: 30, large: 45 });
      } else {
        // Desktop
        setCubeSizes({ small: 40, large: 60 });
      }
    };

    updateSizes();
    window.addEventListener("resize", updateSizes);
    return () => window.removeEventListener("resize", updateSizes);
  }, []);

  return (
    <div className="pt-12 bg-black">
      <div className="relative h-[70vh] md:min-h-[90vh] bg-black pt-12 overflow-hidden">
        {/* Background Image */}
        <picture className="absolute inset-0 z-0">
          <source
            media="(max-width: 992px)"
            srcSet={bgmobile}
            type="image/webp"
          />
          <LazyLoadImage
            src={bg}
            alt="Hero background"
            className="w-full h-full object-cover"
          />
        </picture>

        {/* Cubes Floating */}
        <div className="absolute bottom-36 md:bottom-5 left-0 w-full h-full z-10 pointer-events-none">
          <Cube size={cubeSizes.small} left={50} delay={0.2} />
          <Cube size={cubeSizes.large} left={140} delay={0.6} />
        </div>

        {/* Hero Text */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 flex items-top min-h-screen pt-24 md:pt-16 ">
          <div className="text-white max-w-xl text-left space-y-1 md:space-y-4">
            <h1 className="text-2xl sm:text-5xl lg:text-6xl font-semibold uppercase font-serif">
              <span className="text-[#B6B09F] font-extrabold text-4xl sm:text-6xl lg:text-8xl">
                Nikhil
              </span>
              <br />
              Singh
            </h1>
            <h2 className="text-lg text-gray-200 font-serif tracking-widest">
              Web developer
            </h2>
            <p className="text-sm md:text-lg text-gray-200 mx-auto max-w-sm mb-2">
              Turning ideas into seamless digital experiences. Focused on
              clarity, precision, and timeless design.
            </p>
            <StarBorder
              as="button"
              className="custom-class"
              color="cyan"
              speed="5s"
            >
              <button
                onClick={() => {
                  const section = document.getElementById("Project");
                  if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="px-2 sm:px-6 py-2 sm:py-3 text-white rounded-lg transition"
              >
                Explore My Work
              </button>
            </StarBorder>
          </div>
        </div>
      </div>
    </div>
  );
}
