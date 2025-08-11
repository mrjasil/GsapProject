import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function FloatingNeonShapes() {
  const containerRef = useRef(null);

  useEffect(() => {
    const shapes = containerRef.current.querySelectorAll(".shape");

    shapes.forEach((shape) => {
      const randomX = gsap.utils.random(-50, 50);
      const randomY = gsap.utils.random(-50, 50);
      const duration = gsap.utils.random(3, 7);

      gsap.to(shape, {
        x: `+=${randomX}`,
        y: `+=${randomY}`,
        duration: duration,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: gsap.utils.random(0, 2),
      });

      // Optional rotation for some shapes
      if (shape.classList.contains("rotating")) {
        gsap.to(shape, {
          rotation: 360,
          duration: gsap.utils.random(6, 12),
          repeat: -1,
          ease: "linear",
        });
      }
    });
  }, []);

  const colors = ['#ff0080', '#00ffff', '#ff4000', '#8000ff'];

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 2 }}
    >
      {/* Neon Rings */}
      {Array.from({ length: 8 }).map((_, i) => {
        const color = colors[Math.floor(Math.random() * colors.length)];
        return (
          <div
            key={`ring-${i}`}
            className="shape absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${60 + Math.random() * 100}px`,
              height: `${60 + Math.random() * 100}px`,
              border: `2px solid ${color}`,
              boxShadow: `0 0 20px ${color}`,
            }}
          />
        );
      })}

      {/* Glowing Triangles */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={`triangle-${i}`}
          className="shape absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: "0",
            height: "0",
            borderLeft: "15px solid transparent",
            borderRight: "15px solid transparent",
            borderBottom: "25px solid #00ffff",
            filter: "drop-shadow(0 0 10px #00ffff)",
          }}
        />
      ))}

      {/* Hexagons */}
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={`hex-${i}`}
          className="shape rotating absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: "40px",
            height: "40px",
            background: "linear-gradient(45deg, #ff0080, #8000ff)",
            clipPath:
              "polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)",
            filter: "drop-shadow(0 0 15px #ff0080)",
          }}
        />
      ))}
    </div>
  );
}
