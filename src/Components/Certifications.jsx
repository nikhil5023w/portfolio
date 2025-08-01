import React from "react";
import certIcon from "../assets/images/certificate.webp";
import MagnetLines from "./MagnetLines";
import { LazyLoadImage } from "react-lazy-load-image-component";

const certificateData = [
  {
    title: "React – The Complete Guide (incl. Next.js, Redux)",
    provider: "Udemy",
    date: "2025",
    description:
      "Covered React fundamentals, state management with Redux, routing, and component architecture with real-world projects.",
  },
  {
    title: "Frontend Developer Internship Certificate",
    provider: "SSPL Group",
    date: "Nov 2024 – Apr 2025",
    description:
      "Completed a 6-month internship focusing on ReactJS, UI design, form integration, animations, and deploying production-ready websites.",
  },
];

export default function CertificateSection() {
  return (
    <section className="relative  bg-gradient-to-t from-black to-neutral-800 py-6 px-4 text-white overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <MagnetLines
          rows={9}
          columns={9}
          containerSize="100%"
          lineColor="#F2F2F2"
          lineWidth="0.6vmin"
          lineHeight="4vmin"
          baseAngle={0}
        />
      </div>

      {/* === Main Content === */}
      <div className="relative z-10 px-2 py-12">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase mb-2 md:mb-12 tracking-widest font-serif">
            Certifications
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 lg:gap-8">
            {/* Certificate Icon */}
            <LazyLoadImage
              src={certIcon}
              alt="Certificates"
              className="w-52 h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 object-contain"
            />

            {/* Certificate List */}
            <div className="flex-1 w-full max-w-xl space-y-8 text-left">
              {certificateData.map((cert, index) => (
                <div key={index} className="border-l-4 border-[#B6B09F] pl-5">
                  <h3 className="text-lg md:text-xl font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {cert.provider} | {cert.date}
                  </p>
                  <p className="text-gray-300 text-sm mt-1">
                    {cert.description}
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
