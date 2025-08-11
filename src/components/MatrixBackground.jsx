import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function MatrixBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノ";
    const totalCols = Math.floor(window.innerWidth / 20); // column count
    const totalRows = Math.floor(window.innerHeight / 20); // row count

    // Create spans for all characters
    for (let col = 0; col < totalCols; col++) {
      for (let row = 0; row < totalRows; row++) {
        const span = document.createElement("span");
        span.textContent = chars.charAt(Math.floor(Math.random() * chars.length));
        span.style.position = "absolute";
        span.style.left = `${col * 20}px`;
        span.style.top = `${row * 20}px`;
        span.style.color = "#00ff41";
        span.style.opacity = 0;
        container.appendChild(span);

        // GSAP animation for each char
        gsap.to(span, {
          opacity: 1,
          y: "+=40",
          repeat: -1,
          yoyo: true,
          duration: gsap.utils.random(1, 3),
          delay: gsap.utils.random(0, 3),
          ease: "none"
        });
      }
    }
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        zIndex: -1,
        backgroundColor: "black",
      }}
    />
  );
}
