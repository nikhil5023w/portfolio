import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaNodeJs,
  FaGithub,
  FaWordpress,
} from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiFigma } from "react-icons/si";
import { motion } from "framer-motion";
import Nicepage from "../assets/images/Skill/nicepage.webp";
import { LazyLoadImage } from "react-lazy-load-image-component";

const skills = [
  { icon: <FaHtml5 className="text-orange-500" />, name: "HTML", level: 95 },
  { icon: <FaCss3Alt className="text-blue-500" />, name: "CSS", level: 95 },
  { icon: <FaJs className="text-yellow-400" />, name: "JavaScript", level: 70 },
  { icon: <FaReact className="text-blue-400" />, name: "React", level: 80 },
  { icon: <FaPython className="text-blue-600" />, name: "Python", level: 30 },
  {
    icon: <SiMongodb className="text-green-600" />,
    name: "MongoDB",
    level: 50,
  },
  { icon: <FaNodeJs className="text-green-700" />, name: "Node.js", level: 40 },
  {
    icon: <SiTailwindcss className="text-cyan-400" />,
    name: "Tailwind",
    level: 90,
  },
  {
    icon: <FaGithub className="text-gray-700 dark:text-white" />,
    name: "GitHub",
    level: 80,
  },
  { icon: <SiFigma className="text-pink-500" />, name: "Figma", level: 20 },
  {
    icon: <FaWordpress className="text-blue-600" />,
    name: "WordPress",
    level: 30,
  },
  {
    icon: (
      <LazyLoadImage
        src={Nicepage}
        alt="Nicepage"
        className="w-9 h-9 md:w-12 md:h-12 object-contain"
      />
    ),
    name: "Nicepage",
    level: 80,
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function MySkills() {
  return (
    <section className="relative w-full bg-gradient-to-t from-black to-neutral-800 py-8 md:py-16 px-4 text-white overflow-hidden">
      {/* Background Bubbles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${3 + Math.random() * 8}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-white font-serif"
        >
          My Skills
        </motion.h2>

        {/* Skills Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-10"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={item}
              className="flex flex-col items-center justify-center gap-1 md:gap-2 group relative"
            >
              {/* Icon with glow */}
              <motion.div
                whileHover={{ y: -5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="text-4xl md:text-5xl relative"
              >
                <div className="absolute -inset-1 blur-md bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-80 transition-all duration-500 rounded-full"></div>
                <div className="relative z-10">{skill.icon}</div>
              </motion.div>

              {/* Name */}
              <span className="text-sm md:text-base font-medium text-white">
                {skill.name}
              </span>

              {/* Progress bar */}
              <div className="w-full h-[5px] md:h-2 bg-gray-700 rounded-full overflow-hidden relative group">
                {/* Tooltip */}
                <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 text-sm bg-white text-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                  {skill.level}%
                </div>

                {/* Animated wave bar */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.2 }}
                  className="h-full relative overflow-hidden rounded-full"
                >
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg width=\'100\' height=\'20\' viewBox=\'0 0 100 20\' xmlns=\'http://www.w3.org/2000/svg\'><path d=\'M0 10 Q 25 0, 50 10 T 100 10 V20 H0 Z\' fill=\'%23ffffff22\'/></svg>')] bg-repeat-x animate-wave" />
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 opacity-90" />
                  {/* <div className="absolute inset-0 bg-gradient-to-r from-[#B6B09F] via-[#EAE4D5] to-[#F2F2F2] opacity-90" /> */}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
