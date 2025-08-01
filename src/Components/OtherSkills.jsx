import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import FallingText from "./FallingText";

export default function OtherSkills({ scrollTargets }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" }); // adjust margin to control trigger point

  const handleScroll = (direction) => {
    const targetRef = scrollTargets?.[direction];
    if (targetRef?.current) {
      targetRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div ref={sectionRef} className="bg-black py-12 flex justify-center">
      <div className="relative w-[90%] sm:mx-auto px-4 mr-10">
        {/* Scrollable content box */}
        <div className="h-[60vh] border-gray-200 border-2 rounded-3xl overflow-auto scroll-smooth">
          <FallingText
            text={`Responsive Web Design REST API Integration Form Handling SEO Optimization Cross-Browser Compatibility SPA Development  Google Sheets & Drive Integration  Web Animations AOS, Framer Motion  Website Deployment`}
            highlightWords={[
              "Responsive",
              "Integration",
              "SEO ",
              "Cross-Browser",
              "Google ",
              "Motion",
              "AOS",
            ]}
            highlightClass="highlighted"
            trigger="hover"
            backgroundColor="transparent"
            wireframes={false}
            gravity={0.1}
            fontSize="clamp(1.2rem, 4vw, 2rem)"
            mouseConstraintStiffness={0.9}
          />
        </div>

        {/* === Dot, Lines, and Scroll Buttons === */}
        <div className="absolute -right-5 top-0 bottom-0 flex items-center justify-center">
          <div className="relative h-full flex flex-col items-center justify-center">
            {/* Center Dot */}
            <div className="absolute top-1/2 -translate-y-1/2 w-1 h-1 bg-white rounded-full z-20" />

            {/* Upper Line */}
            <motion.div
              className="absolute top-[calc(50%-46px)] w-[2px] bg-white origin-bottom z-10"
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{ height: 40 }}
            />

            {/* Scroll Up Button */}
            <motion.svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              className="absolute top-[calc(50%-85px)] z-20 pointer-events-auto cursor-pointer"
              onClick={() => handleScroll("up")}
            >
              <motion.path
                d="M18 34 A16 16 0 0 0 18 2"
                fill="transparent"
                stroke="white"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: 1.2 }}
              />
              <motion.path
                d="M18 34 A16 16 0 0 1 18 2"
                fill="transparent"
                stroke="white"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: 1.2 }}
              />
              <motion.text
                x="18"
                y="22"
                textAnchor="middle"
                fontSize="14"
                fill="white"
                initial={{ opacity: 0, y: 0 }}
                animate={
                  isInView
                    ? { opacity: 1, y: [0, -5, 0] }
                    : { opacity: 0, y: 0 }
                }
                transition={{
                  delay: 2,
                  duration: 0.8,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
                style={{ pointerEvents: "none" }}
              >
                ▲
              </motion.text>
            </motion.svg>

            {/* Lower Line */}
            <motion.div
              className="absolute top-[235px] sm:top-[195px] w-[2px] bg-white origin-top z-10"
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{ height: 40 }}
            />

            {/* Scroll Down Button */}
            <motion.svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              className="absolute top-[calc(50%+50px)] z-20 pointer-events-auto cursor-pointer"
              onClick={() => handleScroll("down")}
            >
              <motion.path
                d="M18 2 A16 16 0 0 1 18 34"
                fill="transparent"
                stroke="white"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: 1.2 }}
              />
              <motion.path
                d="M18 2 A16 16 0 0 0 18 34"
                fill="transparent"
                stroke="white"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: 1.2 }}
              />
              <motion.text
                x="18"
                y="24"
                textAnchor="middle"
                fontSize="14"
                fill="white"
                initial={{ opacity: 0, y: 0 }}
                animate={
                  isInView ? { opacity: 1, y: [0, 5, 0] } : { opacity: 0, y: 0 }
                }
                transition={{
                  delay: 2,
                  duration: 0.8,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
                style={{ pointerEvents: "none" }}
              >
                ▼
              </motion.text>
            </motion.svg>
          </div>
        </div>
      </div>
    </div>
  );
}
