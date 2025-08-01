import React, { useState, useEffect } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FaCookieBite } from "react-icons/fa6";
import logo from "../assets/images/Logo-Nikhil.webp";

const Footer = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [popupType, setPopupType] = useState("");
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("cookieAccepted");

    if (seen !== "true") {
      const timer = setTimeout(() => {
        setShowCookieBanner(true); // show after 2 seconds
      }, 2000);

      return () => clearTimeout(timer); // cleanup on unmount
    } else {
      setShowCookieBanner(false); // already accepted, don't show
    }
  }, []);

  const handleCookieClose = () => {
    setShowCookieBanner(false);
    localStorage.setItem("cookieAccepted", "true");
  };

  const handleOpen = (type) => {
    setPopupType(type);
    setShowPopup(true);
  };

  const handleClose = () => {
    setShowPopup(false);
    setPopupType("");
  };

  return (
    <footer className="bg-black relative text-white overflow-hidden">
      <div className="py-10 md:py-16  ">
        <div className="max-w-7xl md:mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-6 gap-4 lg:gap-12 bg-white/30 backdrop-blur-2xl py-2 md:py-4 rounded-xl mx-2">
          <div className="sm:col-span-1 flex flex-col items-center text-center lg:items-start lg:text-left">
            <LazyLoadImage
              src={logo}
              alt="Logo"
              loading="lazy"
              className="w-auto h-24 md:h-36 "
            />
          </div>
          <div className="sm:col-span-2 flex flex-col items-center text-center lg:items-start md:text-left">
            <p className="text-sm text-white max-w-sm">
              Hi, I’m Nikhil Singh — a passionate developer focused on crafting
              intuitive, accessible, and meaningful digital experiences through
              clean and elegant code. I enjoy solving real-world problems with
              thoughtful design and efficient logic. My approach emphasizes
              clarity, user experience, and continual growth. Every project is
              an opportunity to learn something new and build solutions that
              make a positive impact.
            </p>
          </div>

          <div className="sm:col-span-2 flex flex-row  md:items-start justify-center items-center text-center">
            <div className="flex-1 text-sm text-gray-300">
              <h2 className="font-semibold text-lg mb-3 text-white">
                Quick Links
              </h2>
              <ul className="space-y-2">
                {["Home", "Skills", "Project"].map((label) => (
                  <li key={label}>
                    <button
                      onClick={() => {
                        const section = document.getElementById(label);
                        if (section)
                          section.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="hover:text-[#ff7373] transition hover:font-semibold"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-1 text-sm text-gray-300">
              <h2 className="font-semibold text-lg mb-3 text-white">
                Overview
              </h2>
              <ul className="space-y-2">
                {["About", "contactus"].map((label) => (
                  <li key={label}>
                    <button
                      onClick={() => {
                        const section = document.getElementById(label);
                        if (section)
                          section.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="hover:text-[#ff7373] transition hover:font-semibold"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="sm:col-span-1 flex flex-col items-center text-center lg:items-start">
            <h3 className="text-base font-semibold text-white mb-3">
              Connect with Me
            </h3>
            <div className="flex gap-4 text-2xl">
              <a
                href="https://www.linkedin.com/in/nikhil-singh-4bb061243/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition "
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com/nikhil5023w"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition"
              >
                <FaGithub />
              </a>
              <a
                href="mailto:nikhil5023w@gmail.com"
                className="hover:text-red-400 transition"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full border-t border-white/20 bg-black/80">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">
          <p>
            © 2025 <span className="hover:text-[#B6B09F]">Nikhil</span>. All
            rights reserved.
          </p>
          <div className="flex gap-4 flex-wrap justify-center mt-2 md:mt-0">
            <button
              onClick={() => handleOpen("terms")}
              className="hover:text-[#B6B09F] transition"
            >
              Terms & Conditions
            </button>
            <button
              onClick={() => handleOpen("privacy")}
              className="hover:text-[#B6B09F] transition"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => handleOpen("disclaimer")}
              className="hover:text-[#B6B09F] transition"
            >
              Disclaimer
            </button>
          </div>
        </div>
      </div>
      {showCookieBanner && (
        <div className="fixed bottom-2 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-t from-white/30 via-black/20 to-black/40 font-semibold backdrop-blur-2xl text-black px-6 py-4 rounded-2xl shadow-2xl border border-white/20 max-w-5xl w-[90%] sm:w-full flex items-start gap-4 animate-fadeUp transition-all duration-300">
          <FaCookieBite className="text-3xl text-yellow-400 shrink-0 mt-1" />
          <div className="text-sm flex-1 leading-snug text-white">
            We use cookies to personalize content, analyze traffic, and enhance
            your experience. By continuing to browse, you agree to our use of
            cookies.
            <div className="mt-3 flex justify-end gap-3">
              <button
                onClick={handleCookieClose}
                className=" text-white px-4 py-1 rounded-md text-sm bg-green-500/30 backdrop-blur-2xl shadow-2xl border border-white/20"
              >
                Accept
              </button>
              <button
                onClick={handleCookieClose}
                className=" text-white px-4 py-1 rounded-md text-sm bg-red-500/30 backdrop-blur-2xl shadow-2xl border border-white/20"
              >
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopup && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/40 z-[99]"
            onClick={handleClose}
          />

          {/* Popup Box */}
          <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-[100] w-[90%] sm:w-[80%] md:w-[70%] lg:w-[60%] max-h-[80vh] overflow-y-auto bg-gradient-to-t from-white/30 via-black/20 to-black/40 font-semibold backdrop-blur-2xl text-black px-6 py-6 rounded-2xl shadow-2xl border border-white/20 animate-fadeUp transition-all duration-300">
            {/* Header */}
            <div className="flex justify-between items-center mb-4 sticky top-0   z-10">
              <h2 className="text-lg md:text-xl font-semibold text-[#EAE4D5]">
                {popupType === "terms"
                  ? "Terms & Conditions"
                  : popupType === "privacy"
                  ? "Privacy Policy"
                  : "Disclaimer"}
              </h2>
              <button
                className="text-2xl text-white hover:text-[#B6B09F] transition"
                onClick={handleClose}
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="text-sm md:text-base text-gray-200 space-y-4 leading-relaxed">
              {popupType === "terms" ? (
                <>
                  <p>
                    By accessing this website, you agree not to copy, reproduce,
                    or reuse any content (including code, designs, or text)
                    without prior permission.
                  </p>
                  <p>
                    This site is intended to showcase personal projects and
                    capabilities. All information is subject to change and may
                    be updated over time.
                  </p>
                </>
              ) : popupType === "privacy" ? (
                <>
                  <p>
                    We only collect the information you enter in the contact
                    form, and it's used solely to respond to your message. We do
                    not share your data with any third parties.
                  </p>{" "}
                  <p>
                    This site may use basic cookies to improve your experience,
                    but no personal tracking or data sharing is involved.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All content is shared for informational purposes only. While
                    every effort is made to keep the site accurate and up to
                    date, no guarantees are made.
                  </p>
                  <p>
                    For inquiries or clarifications, feel free to reach out.
                  </p>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </footer>
  );
};

export default Footer;
