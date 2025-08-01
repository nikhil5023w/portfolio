import React, { useRef, useEffect } from "react";

export default function Bubble({ size, initialX, initialY, containerRef }) {
  const ref = useRef();
  const velocity = useRef({
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
  });

  useEffect(() => {
    let animationFrame;

    const animate = () => {
      const bubble = ref.current;
      const container = containerRef.current;
      if (!bubble || !container) return;

      let { vx, vy } = velocity.current;
      let x = bubble.offsetLeft + vx;
      let y = bubble.offsetTop + vy;

      const maxX = container.clientWidth - size;
      const maxY = container.clientHeight - size;

      if (x <= 0 || x >= maxX) vx = -vx;
      if (y <= 0 || y >= maxY) vy = -vy;

      velocity.current = { vx, vy };
      bubble.style.transform = `translate(${x}px, ${y}px)`;

      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [containerRef, size]);

  return (
    <div
      ref={ref}
      className="absolute bg-white/20 rounded-full"
      style={{
        width: size,
        height: size,
        top: initialY,
        left: initialX,
      }}
    />
  );
}
