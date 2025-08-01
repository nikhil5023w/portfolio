import { useState, useEffect } from "react";
import Lottie from "lottie-react";
import handTap from "../assets/handTap.json";
import ContactForm from "./ContactForm";
import myImage from "../assets/images/collab.webp";
import Arrow from "../assets/images/Arrow.webp";
import { LazyLoadImage } from "react-lazy-load-image-component";

const darkenColor = (hex, percent) => {
  let color = hex.startsWith("#") ? hex.slice(1) : hex;
  if (color.length === 3)
    color = color
      .split("")
      .map((c) => c + c)
      .join("");
  const num = parseInt(color, 16);
  const r = Math.floor(((num >> 16) & 0xff) * (1 - percent));
  const g = Math.floor(((num >> 8) & 0xff) * (1 - percent));
  const b = Math.floor((num & 0xff) * (1 - percent));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b)
    .toString(16)
    .slice(1)
    .toUpperCase()}`;
};

const Folder = ({ color = "#F8D775", className = "" }) => {
  const [open, setOpen] = useState(false);
  const [offsets, setOffsets] = useState(Array(3).fill({ x: 0, y: 0 }));

  const folderBack = darkenColor(color, 0.08);
  const paperColors = ["#f7ecf5", "#e7f6ed", "#e7f1f7"];
  const [transforms, setTransforms] = useState([
    "translate(-150%, -80%) rotate(-15deg)",
    "translate(40%, -80%) rotate(15deg)",
    "translate(-50%, -140%) rotate(0deg)",
  ]);

  useEffect(() => {
    const updateTransforms = () => {
      const width = window.innerWidth;

      if (width < 576) {
        // Small screens (mobile)
        setTransforms([
          "translate(-105%, -40%) rotate(-15deg)",
          "translate(0%, -40%) rotate(15deg)",
          "translate(-50%, -140%) rotate(0deg)",
        ]);
      } else if (width >= 576 && width < 765) {
        // Medium screens (tablet)
        setTransforms([
          "translate(-150%, -60%) rotate(-15deg)",
          "translate(40%, -60%) rotate(15deg)",
          "translate(-50%, -140%) rotate(0deg)",
        ]);
      } else if (width >= 765 && width < 1024) {
        // Medium screens (tablet)
        setTransforms([
          "translate(-115%, -40%) rotate(-15deg)",
          "translate(5%, -40%) rotate(15deg)",
          "translate(-50%, -140%) rotate(0deg)",
        ]);
      } else {
        // Large screens (desktop)
        setTransforms([
          "translate(-120%, -40%) rotate(-15deg)",
          "translate(20%, -40%) rotate(15deg)",
          "translate(-50%, -140%) rotate(0deg)",
        ]);
      }
    };

    updateTransforms();
    window.addEventListener("resize", updateTransforms);
    return () => window.removeEventListener("resize", updateTransforms);
  }, []);

  const handleMouse = (e, i, leave = false) => {
    if (!open) return;
    const x = leave
      ? 0
      : (e.clientX - e.currentTarget.getBoundingClientRect().left - 100) * 0.2;
    const y = leave
      ? 0
      : (e.clientY - e.currentTarget.getBoundingClientRect().top - 80) * 0.2;
    setOffsets((prev) => prev.map((o, idx) => (idx === i ? { x, y } : o)));
  };

  const papers = [
    {
      label: "📞 Phone: ",
      sublabel: "+91 9265649251",
      href: "tel:+919265649251",
    },
    {
      label: "📧 Email: ",
      sublabel: "nikhil5023w@gmail.com",
      href: "mailto:nikhil5023w@gmail.com",
    },
    {
      label: "🔗 LinkedIn: ",
      sublabel: "in/nikhil-singh",
      href: "https://www.linkedin.com/in/nikhil-singh-4bb061243/",
      external: true,
    },
  ];

  return (
    <div className="overflow-x-hidden bg-gradient-to-t from-black to-neutral-800 pt-36 px-4">
      <div className="relative max-w-6xl mx-auto bg-gradient-to-l from-[#a09882] via-[#b6b09f] to-[#ccc8bc] flex flex-col sm:flex-row items-center justify-between rounded-3xl p-6  gap-6 mb-10 shadow-xl">
        <div className="w-full lg:w-1/2 space-y-4 text-black">
          <h2 className="text-2xl lg:text-4xl font-bold font-serif">
            Let's Connect & Collaborate
          </h2>
          <p className="text-sm lg:text-lg leading-relaxed text-black/80">
            I'm always excited to connect with like-minded individuals,
            potential collaborators, or anyone curious about my work. Whether
            you have a question, an idea, or just want to say hello — feel free
            to reach out. Let’s create something awesome together!
          </p>
        </div>
        <div id="contactus" className="w-full lg:w-1/2 flex justify-center">
          <LazyLoadImage
            src={myImage}
            alt="Contact illustration"
            className="w-48 md:w-96 object-contain"
          />
        </div>
        <div className="absolute right-0 -bottom-16 md:-bottom-20 rotate-45">
          <LazyLoadImage
            src={Arrow}
            alt="Arrow"
            className="w-28 md:w-36 object-contain"
          />
        </div>
      </div>

      <div
        className={`max-w-6xl mx-auto bg-white flex flex-col md:flex-row items-start md:items-start justify-between rounded-3xl p-6 lg:p-12 gap-8 shadow-xl ${className}`}
      >
        {/* Folder Card */}
        <div className="relative w-full md:w-1/2 flex justify-center">
          {!open && (
            <Lottie
              animationData={handTap}
              loop
              className="w-24 h-24 absolute bottom-0 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            />
          )}

          <div
            className="relative cursor-pointer group"
            onClick={() => {
              setOpen((prev) => !prev);
              if (open) setOffsets(Array(3).fill({ x: 0, y: 0 }));
            }}
            style={{ transform: open ? "translateY(-12px)" : undefined }}
          >
            <h2 className="text-xl md:text-3xl font-serif font-bold text-black pb-8 text-center">
              Contact Details
            </h2>

            <div
              className="relative w-[220px] md:w-[320px] h-[150px] md:h-[220px] rounded-b-xl rounded-tr-xl"
              style={{ backgroundColor: folderBack }}
            >
              <span
                className="absolute bottom-full left-0 w-[60px] h-[20px] rounded-t-md"
                style={{ backgroundColor: folderBack }}
              />

              {papers.map((paper, i) => (
                <a
                  key={i}
                  href={paper.href}
                  target={paper.external ? "_blank" : "_self"}
                  rel={paper.external ? "noopener noreferrer" : ""}
                  onMouseMove={(e) => handleMouse(e, i)}
                  onMouseLeave={() => handleMouse(null, i, true)}
                  className={`absolute left-1/2 z-20 transition-all duration-300 drop-shadow-xl ${
                    {
                      true: "hover:scale-105",
                      false:
                        "translate-y-[8%] group-hover:translate-y-[2%] group-hover:translate-x-[-45%] -translate-x-1/2",
                    }[open.toString()]
                  }`}
                  style={{
                    width: `200px`,
                    height: `80px`,
                    padding: "16px",
                    backgroundColor: paperColors[i],
                    transform: open
                      ? `${transforms[i]} translate(${offsets[i].x}px, ${offsets[i].y}px)`
                      : undefined,
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    fontSize: "1rem",

                    textDecoration: "none",
                    color: "#000",
                    lineHeight: "1.4",
                    whiteSpace: "pre-wrap",
                    boxSizing: "border-box",
                  }}
                >
                  <span className="block">
                    <span style={{ fontWeight: 400 }}>{paper.label}</span>
                    <br />
                    <span style={{ fontWeight: 600 }}>{paper.sublabel}</span>
                  </span>
                </a>
              ))}

              {[15, -15].map((angle, i) => (
                <div
                  key={i}
                  className="absolute w-full h-[95%] z-30 top-4 origin-bottom transition-all duration-300"
                  style={{
                    backgroundColor: color,
                    borderRadius: "10px 60px 15px 15px",
                    transform: open ? `skew(${angle}deg) scaleY(0.6)` : "none",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="w-full md:w-1/2">
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default Folder;
