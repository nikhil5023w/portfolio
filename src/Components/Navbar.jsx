import React, { useState, useEffect } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import Logo from "../assets/images/Nikhil.webp";
import BookingForm from "./ContactForm";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import aboutIcon from "../assets/images/Icons/Aboutus.webp";
import SkillsIcon from "../assets/images/Icons/TheProject.webp";
import projectIcon from "../assets/images/Icons/Gallery.webp";
import amenitiesIcon from "../assets/images/Icons/Amenities.webp";
import contactIcon from "../assets/images/Icons/contactus.webp";
const Navbar1 = () => {
  const [openRight, setOpenRight] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <nav
        className={`fixed top-0 left-2 right-2 md:top-0 lg:left-4 lg:right-4 z-50 bg-gradient-to-b from-white/30 via-white/35 to-white/40 shadow-md rounded-2xl backdrop-blur-sm transition-transform duration-300 ${
          showNavbar ? "translate-y-2" : "-translate-y-24"
        }`}
      >
        <div className="max-w-7xl mx-auto px-2 lg:px-4 flex items-center justify-between relative my-1 sm:my-0">
          <div className="flex-shrink-0 z-10">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="focus:outline-none py-1"
            >
              <LazyLoadImage
                src={Logo}
                loading="lazy"
                alt="Logo"
                className="h-10 md:h-8 lg:h-16 w-auto brightness-150"
              />
            </button>
          </div>

          {/* Center - Nav Buttons */}
          <ul className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center space-x-4 lg:space-x-8 font-bold text-sm lg:text-[15px] py-2">
            {[
              { label: "Home", id: "Home" },
              { label: "About", id: "About" },
              { label: "Skills", id: "Skills" },
              { label: "Project", id: "Project" },
              { label: "Contact us", id: "contactus" },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => {
                    const section = document.getElementById(item.id);
                    if (section) {
                      section.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="uppercase text-black hover:text-[#B6B09F] transition-colors duration-200"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 z-10">
            <div className="hidden md:block py-2">
              <button
                onClick={() => setShowModal(true)}
                className="bg-[#B6B09F] text-white  border-transparent hover:border-[#B6B09F] border-2 hover:bg-transparent hover:text-[#B6B09F] hover:font-bold px-3 lg:px-5 py-1 lg:py-[6px] rounded-2xl transition duration-300"
              >
                Let’s Talk
              </button>
            </div>

            <button
              onClick={() => setOpenAbout(true)}
              className="hidden md:block text-2xl text-black lg:ml-4 hover:text-[#B6B09F] py-2"
            >
              ☰
            </button>
            <button
              onClick={() => setOpenRight(true)}
              className="md:hidden text-3xl text-black py-2 hover:text-[#B6B09F]"
            >
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-4 bottom-4 right-0 w-64 bg-[#F2F2F2] shadow-lg z-50 rounded-2xl transform transition-transform duration-300 ease-in-out md:hidden ${
          openRight ? "-translate-x-2" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-2 border-b border-gray-300">
          <LazyLoadImage
            src={Logo}
            alt="Logo"
            loading="lazy"
            className="h-10"
          />
          <button
            onClick={() => setOpenRight(false)}
            className="text-2xl text-gray-800 hover:text-[#B6B09F] font-bold"
          >
            ✕
          </button>
        </div>
        <div className="overflow-y-auto h-[calc(100%-64px)] p-4 space-y-4 text-gray-800">
          <ul className="flex flex-col space-y-4 uppercase font-bold">
            {[
              { label: "Home", icon: amenitiesIcon, id: "Home" },
              { label: "About", icon: aboutIcon, id: "About" },
              { label: "Skills", icon: SkillsIcon, id: "Skills" },
              { label: "Project", icon: projectIcon, id: "Project" },
              { label: "Contact us", icon: contactIcon, id: "contactus" },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => {
                    const section = document.getElementById(item.id);
                    if (section) {
                      section.scrollIntoView({ behavior: "smooth" });
                      setOpenRight(false);
                    }
                  }}
                  className="flex items-center space-x-3 hover:text-[#B6B09F] transition hover:font-semibold w-full text-left"
                >
                  <LazyLoadImage
                    src={item.icon}
                    loading="lazy"
                    alt={item.label}
                    className="h-4 w-4"
                  />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}

            <li>
              <button
                onClick={() => {
                  setOpenRight(false);
                  setShowModal(true);
                }}
                className="bg-[#B6B09F] text-white  border-transparent hover:border-[#B6B09F] border-2 hover:bg-transparent hover:text-[#B6B09F] hover:font-bold px-3 lg:px-5 py-1 lg:py-[6px] rounded-2xl transition duration-300"
              >
                Let’s Talk
              </button>
            </li>
          </ul>
          <div className="h-[1px] w-full bg-[#B6B09F]"></div>
          <div className="space-y-4 text-sm text-gray-900">
            <h2 className="text-base font-bold text-black font-agatho uppercase">
              "Blending logic and creativity — one smooth interaction at a
              time."
            </h2>
            <p>
              I build clean, responsive web interfaces that feel effortless and
              intuitive.
            </p>

            <p>
              With attention to detail and subtle motion, I bring structure and
              personality to every project — from simple pages to dynamic apps.
            </p>
          </div>

          <div className="flex justify-center space-x-4 text-[#B6B09F] text-2xl">
            <a
              href="https://github.com/nikhil5023w"
              className="hover:text-black justify-center "
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/nikhil-singh-4bb061243/"
              className="hover:text-[#0A66C2]"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:nikhil5023w@gmail.com"
              className="hover:text-red-400"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Side Panel */}
      <div
        className={`fixed top-4 bottom-4 right-0 w-80 bg-[#F2F2F2] shadow-lg  rounded-l-2xl transform transition-transform duration-300 ease-in-out hidden md:block z-50 ${
          openAbout ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b-2 border-[#B6B09F]">
          <div />
          <button
            onClick={() => setOpenAbout(false)}
            className="text-2xl text-gray-800 hover:text-[#B6B09F] transition"
          >
            ✕
          </button>
        </div>
        <div className="flex flex-col items-center text-center h-[calc(100%-80px)] px-6 overflow-y-auto pt-4 pb-8 text-black">
          <LazyLoadImage
            src={Logo}
            alt="Logo"
            className="h-16 mb-6"
            loading="lazy"
          />
          <h2 className="text-xl font-semibold text-[#958c74] font-agathod my-2">
            "Where logic meets creativity — one pixel at a time."
          </h2>

          <p className="text-base my-2 md:my-4 max-w-sm">
            I’m a frontend web developer with a passion for crafting sleek,
            responsive, and interactive digital experiences. My goal? To write
            code that feels invisible and design that feels intuitive.
          </p>

          <p className="text-base my-2 sm:my-4 md:my-6 max-w-sm">
            Every project I build is rooted in thoughtful structure, clean
            aesthetics, and purposeful animation. Whether it’s a landing page or
            a full-fledged web app, I aim to create interfaces that not only
            work flawlessly but *feel* alive.
          </p>

          <div className="flex space-x-4 text-[#958c74]  text-2xl">
            <a
              href="https://github.com/nikhil5023w"
              className="hover:text-black justify-center"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/nikhil-singh-4bb061243/"
              className="hover:text-[#0A66C2]"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:nikhil5023w@gmail.com"
              className="hover:text-red-400"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>

      {/* Booking Modal (only once) */}
      {showModal && (
        <BookingForm isModal={true} onClose={() => setShowModal(false)} />
      )}
    </>
  );
};

export default Navbar1;
