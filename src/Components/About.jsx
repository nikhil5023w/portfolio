import React from "react";
import { FaArrowRight } from "react-icons/fa";
import leftImg from "../assets/images/left-image2.webp";
import smallImg from "../assets/images/small-image.webp";
import { LazyLoadImage } from "react-lazy-load-image-component";

export default function SectionLayout() {
  return (
    <section className="w-full bg-gradient-to-b from-black/95 via-black to-neutral-800 pt-8 md:py-16 px-2 md:px-4 text-white">
      <div className="w-full md:max-w-6xl mx-auto">
        {/* Top Line + Title + Boxes */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-4 md:mb-12">
          {/* Left Title */}
          <div className="flex items-start gap-1 md:gap-4">
            <div className="w-8 sm:w-24 h-[2px] bg-[#EAE4D5] mt-6 md:mt-10 " />
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white  font-serif">
              Crafting Digital Experiences
              <br />
              with Clean & Scalable Code
            </h2>
          </div>

          <div className="absolute right-0 sm:right-24 lg:right-64">
            <div className="relative w-20 h-20 ">
              <div className="absolute top-12 sm:top-1 right-1  w-8 h-8 md:w-14 md:h-14 bg-[#F2F2F2]" />
              <div className="absolute top-16 sm:top-6 right-4 sm:right-6  w-8 h-8 md:w-14 md:h-14 bg-[#B6B09F]" />
            </div>
          </div>
        </div>

        {/* 2 Column Content */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-10 items-start mx-2">
          {/* Left Image */}
          <div className="md:w-2/5 w-full flex justify-center">
            <LazyLoadImage
              src={leftImg}
              alt="Side Visual"
              className="w-32 md:w-72 h-40 md:h-[400px]"
            />
          </div>

          {/* Right Content */}
          <div className="md:w-3/5 w-full space-y-6">
            {/* Paragraph */}
            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed sm:mx-8 md:mx-0">
              I’m a passionate Frontend Developer with a strong focus on
              creating responsive, user-centric web experiences. I specialize in
              building elegant, high-performance interfaces using modern
              technologies like React.js, Tailwind CSS, and JavaScript. My work
              blends design sensibility with technical precision to deliver
              engaging and accessible digital solutions.
            </p>

            {/* Icon and Image Row */}
            <div className="flex flex-row items-center gap-6">
              {/* Rotating SVG + Arrow Icon */}
              <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                <div className="absolute w-full h-full animate-spin-slow">
                  <svg viewBox="0 0 90 90" className="w-full h-full">
                    <defs>
                      <path
                        id="circlePath"
                        d="M 48, 46
                          m -38, 0
                          a 35,35 0 1,1 70,0
                          a 35,35 0 1,1 -70,0"
                        fill="none"
                      />
                    </defs>
                    <text fill="white" fontSize="8" fontWeight="bold">
                      <textPath
                        xlinkHref="#circlePath"
                        startOffset="0"
                        textLength="215"
                      >
                        Frontend Developer • React • Tailwind •
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="bg-blue-100 rounded-full p-4">
                  <FaArrowRight className="text-black text-xl -rotate-45" />
                </div>
              </div>

              {/* Small Image */}
              <div className="w-full max-w-xs">
                <LazyLoadImage
                  src={smallImg}
                  alt="Small Icon"
                  className="w-36 md:w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
