import React, { useEffect, useState, useCallback } from "react";
import { ScrollStack, ScrollStackItem } from "./ScrollStack";
import { motion } from "framer-motion";
import img1 from "../assets/images/Abodes.webp";
import img2 from "../assets/images/SSPL.webp";
import img3 from "../assets/images/Ekaant.webp";

const projects = [
  {
    title: "Real Estate Group – Corporate Website",
    link: "https://abodes.thestrand.in",
    stack:
      "HTML ⋆ CSS ⋆ JavaScript ⋆ ReactJS ⋆ UI Design ⋆ Responsive Web Design ⋆ Tailwind CSS ⋆ Bootstrap ⋆ REST APIs ⋆ Form Handling ⋆ Cross-Browser Compatibility ⋆ SEO Basics",
    description:
      "Built a modern, responsive single-page real estate website using ReactJS, Tailwind CSS, and Bootstrap.",
    image: img1,
  },
  {
    title: "SSPL Group – Corporate Website",
    link: "https://ssplindia.co.in",
    stack:
      "HTML ⋆ CSS ⋆ JavaScript ⋆ ReactJS ⋆ React Router ⋆ Tailwind CSS ⋆ Bootstrap ⋆ AOS ⋆ Framer Motion ⋆ REST APIs ⋆ UI/UX Design ⋆ SEO ⋆ GoDaddy",
    description:
      "Developed a responsive multi-page corporate site for SSPL Group with smooth animations and production deployment.",
    image: img2,
  },
  {
    title: "Ekant Group – Corporate Website",
    link: "https://ekaantphursungi.com/",
    stack:
      "HTML ⋆ CSS ⋆ JavaScript ⋆ ReactJS ⋆ React Router ⋆ Tailwind CSS ⋆ Bootstrap ⋆ AOS ⋆ Framer Motion ⋆ REST APIs ⋆ UI/UX Design ⋆ SEO ⋆ GoDaddy",
    description:
      "Developed a responsive single-page corporate site for Ekant Group with smooth animations and production deployment.",
    image: img3,
  },
];

const bgColors = ["bg-[#aba491]", "bg-[#a09882]", "bg-[#958c74]"];

export default function ProjectSection() {
  const [isMedium, setIsMedium] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const updateIndex = useCallback((i) => setActiveIndex(i), []);

  useEffect(() => {
    const checkScreen = () => {
      setIsMedium(window.innerWidth >= 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <section className="bg-gradient-to-b from-black to-neutral-800 py-6 md:py-16 px-4 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold uppercase text-center mb-4 md:mb-12 tracking-widest font-serif">
          Projects
        </h2>

        <ScrollStack>
          {projects.map((project, index) => (
            <ScrollStackItem
              key={index}
              index={index}
              activeIndex={activeIndex}
              setActiveIndex={updateIndex}
            >
              <div
                className={`relative flex flex-col md:flex-row border-l-4 border-[#d7d4ca] rounded-xl shadow-2xl backdrop-blur-sm ${bgColors[index]} overflow-hidden  sm:mx-6 md:mx-0`}
              >
                {/* Text Section */}
                <div className="md:w-2/5 p-2 lg:p-6 space-y-2 lg:space-y-4">
                  <h3 className="text-2xl lg:text-3xl font-semibold font-serif">
                    {project.title}
                  </h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#99c9ff] underline text-sm"
                  >
                    {project.link}
                  </a>

                  {/* Scrolling Stack */}
                  <div className="space-y-2 py-0 md:py-2">
                    <div className="overflow-hidden w-full">
                      <motion.div
                        className="flex gap-1 text-sm text-gray-100 w-max"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                          repeat: Infinity,
                          duration: 20,
                          ease: "linear",
                        }}
                      >
                        {[
                          ...project.stack.split("⋆"),
                          ...project.stack.split("⋆"),
                        ].map((item, idx) => (
                          <span key={idx} className="whitespace-nowrap">
                            {item.trim()}{" "}
                            <span className="text-[#88b5ff]">⋆</span>
                          </span>
                        ))}
                      </motion.div>
                    </div>

                    <div className="overflow-hidden w-full">
                      <motion.div
                        className="flex gap-1 text-sm text-gray-100 w-max"
                        animate={{ x: ["-50%", "0%"] }}
                        transition={{
                          repeat: Infinity,
                          duration: 20,
                          ease: "linear",
                        }}
                      >
                        {[
                          ...project.stack.split("⋆"),
                          ...project.stack.split("⋆"),
                        ].map((item, idx) => (
                          <span key={idx} className="whitespace-nowrap">
                            {item.trim()}{" "}
                            <span className="text-[#88b5ff]">⋆</span>
                          </span>
                        ))}
                      </motion.div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-200">{project.description}</p>
                </div>

                {/* Image Section */}
                <div className="w-full md:w-3/5 flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain shadow-lg"
                    style={{
                      clipPath: isMedium
                        ? "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)"
                        : "none",
                    }}
                  />
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}
