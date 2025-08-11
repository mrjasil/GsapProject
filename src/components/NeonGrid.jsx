import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function NeonGrid() {
  const gridRef = useRef(null);

  useEffect(() => {
    // Animate background position to create movement
    gsap.to(gridRef.current, {
      backgroundPosition: "50px 50px",
      duration: 20,
      ease: "none",
      repeat: -1
    });
  }, []);

  return (
    <div className="absolute inset-0" style={{ zIndex: 1 }}>
      <div
        ref={gridRef}
        className="w-full h-full opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(cyan 1px, transparent 1px),
            linear-gradient(90deg, cyan 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px"
        }}
      />
    </div>
  );
}
