import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
export function ScrollStack({ children }) {
  return (
    <div className="relative h-[220vh] sm:h-[250vh] md:h-[200vh]">
      {children}
    </div>
  );
}
export function ScrollStackItem({
  children,
  index,
  activeIndex,
  setActiveIndex,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);
  const opacity = useTransform(scrollYProgress, [0.2, 1], [0.8, 1]);
  const offsetY = index * 60;
  const [lastProgress, setLastProgress] = useState(0);
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const direction = latest > lastProgress ? "down" : "up";

      if (direction === "down" && latest > 0.7) {
        setActiveIndex(index);
      }
      if (direction === "up" && latest < 0.2) {
        setActiveIndex(-1);
      }
      setLastProgress(latest);
    });
    return () => unsubscribe();
  }, [scrollYProgress, lastProgress, index, setActiveIndex]);

  const isBlurred = activeIndex !== -1 && index < activeIndex;
  return (
    <motion.div
      ref={ref}
      style={{
        y,
        opacity,
        zIndex: 10 + index,
      }}
      className="sticky top-0"
    >
      <motion.div
        className="relative"
        style={{
          transform: `translateY(${offsetY}px)`,
          filter: isBlurred
            ? "blur(4px) brightness(80%)"
            : "blur(0px) brightness(100%)",
          transition: "filter 0.4s ease",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
