import React, { useState } from "react";

// Education and Experience Data
const educationData = [
  {
    year: "2021 – 2025",
    degree: "B.Tech – Computer Science and Engineering",
    school: "Parul University",
    desc: "Vadodara, Gujarat",
  },
  {
    year: "2020 – 2021",
    degree: "Higher Secondary (12th), GSEB",
    school: "Glorious International School",
    desc: "Ankleshwar, Gujarat",
  },
  {
    year: "2018 – 2019",
    degree: "Secondary School (10th), GSEB",
    school: "Ascent School",
    desc: "Ankleshwar, Gujarat",
  },
];

const experienceData = [
  {
    year: "2024 – Present",
    role: "Web Developer",
    company:
      "SSPL Group       Dec 2024 – Ongoing (Internship + Job | 8 Months)",
    desc: "Developed and deployed responsive, production-ready websites using React.js, TailwindCSS, and Bootstrap Integrated dynamic content with REST APIs, implemented smooth UI interactions with AOS/Framer Motion, and optimized performance for a seamless user experience across all devicesFocused on component reusability, mobile-first design, form handling, and cross-browser compatibility",
  },
];

export default function EducationExperience() {
  const [activeTab, setActiveTab] = useState("education");

  const isEducation = activeTab === "education";
  const dataToRender = isEducation ? educationData : experienceData;

  return (
    <section className="bg-gradient-to-b from-black to-neutral-800 text-white py-4 md:py-16 px-1 sm:px-4">
      <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-3xl rounded-xl p-0 sm:p-4 lg:p-8">
        <div className="max-w-4xl mx-auto py-4 px-1">
          {/* Tabs */}
          <div className="flex flex-row justify-center mb-6 sm:mb-12 gap-2 sm:gap-6 pt-2">
            <button
              className={`px-2 sm:px-6 py-1 sm:py-2 text-lg sm:text-3xl lg:text-4xl border-2 font-semibold transition-all duration-300 rounded-md ${
                isEducation
                  ? "bg-[#B6B09F] text-white border-[#B6B09F]"
                  : "bg-transparent border-gray-500 hover:border-white"
              }`}
              onClick={() => setActiveTab("education")}
            >
              EDUCATION
            </button>
            <button
              className={`px-4 sm:px-6 py-2 text-lg sm:text-3xl lg:text-4xl border-2 font-semibold transition-all duration-300 rounded-md ${
                !isEducation
                  ? "bg-[#B6B09F] text-white border-[#B6B09F]"
                  : "bg-transparent border-gray-500 hover:border-white"
              }`}
              onClick={() => setActiveTab("experience")}
            >
              EXPERIENCE
            </button>
          </div>

          {/* Content */}
          <div
            className={`flex flex-row gap-8 mt-8 ${
              isEducation ? "flex-row" : "flex-row-reverse"
            }`}
          >
            {/* Timeline (vertical on large screens) */}
            <div className="w-1/3 md:w-1/4 border-l-4 border-r-4 border-[#B6B09F] px-4 flex flex-col justify-between md:justify-between md:h-84">
              {dataToRender.map((item, index) => (
                <div
                  key={index}
                  className="text-sm sm:text-base text-gray-300 font-medium text-center md:my-4 w-full"
                >
                  {item.year}
                </div>
              ))}
            </div>

            {/* Details */}
            <div className="w-full md:w-3/4 space-y-8">
              {dataToRender.map((item, index) => (
                <div
                  key={index}
                  className="pb-2 md:pb-4 border-b border-gray-700"
                >
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white">
                    {isEducation ? item.degree : item.role}
                  </h3>
                  <p className="text-gray-200 text-sm md:text-base mt-1">
                    {isEducation ? item.school : item.company}
                  </p>
                  <p className="text-gray-300 text-xs md:text-sm mt-2 sm:pr-8 md:pr-16 lg:pr-40">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
