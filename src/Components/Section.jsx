import React from "react";
import bgImage from "../assets/images/Section.webp";
import { LazyLoadImage } from "react-lazy-load-image-component";

export default function VisionSection() {
  return (
    <div className="bg-gradient-to-b from-neutral-800 via-black to-neutral-800 py-8 md:py-16">
      <section className="relative md:mx-8 xl:mx-auto max-w-6xl sm:rounded-3xl overflow-hidden shadow-lg  ">
        {/* Background Image */}
        <LazyLoadImage
          src={bgImage}
          alt="Vision background"
          className="w-full h-[50vh] sm:h-[70vh] object-cover"
        />

        {/* Text Overlay */}
        <div className="absolute inset-0 flex items-center justify-start">
          <div className="max-w-7xl px-0 lg:px-12">
            <div className=" text-black px-2 py-6 md:p-10 rounded-xl w-[70%] sm:w-[60%] md:w-[70%] lg:w-[50%]">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 font-serif">
                My Vision
              </h2>
              <p className="text-sm md:text-lg leading-relaxed font-medium text-gray-800">
                I’m driven by the idea that great design is invisible, yet
                impactful. Whether I’m coding an interactive UI or crafting a
                seamless user journey, I strive to blend functionality with
                elegance. My goal is always to build digital experiences that
                are not only visually engaging, but also intuitive and
                accessible to everyone.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
