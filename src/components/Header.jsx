// components/Header.js
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Header() {
  const titleRef = useRef(null);
  const dividerRefs = useRef([]);
  dividerRefs.current = [];

  useEffect(() => {
    // Intro animation
    gsap.fromTo(
      titleRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // Neon dividers entrance
    gsap.fromTo(
      dividerRefs.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.2,
        delay: 0.5
      }
    );

    // Glitch effect loop
    const glitchTl = gsap.timeline({ repeat: -1, repeatDelay: 2 });
    glitchTl
      .to(titleRef.current, {
        x: 2,
        textShadow: "2px 0 #ff0080, -2px 0 #00ffff",
        filter: "blur(1px)",
        duration: 0.05
      })
      .to(titleRef.current, {
        x: -2,
        duration: 0.05
      })
      .to(titleRef.current, {
        x: 0,
        textShadow: "none",
        filter: "none",
        duration: 0.05
      });
  }, []);

  const addToDividerRefs = (el) => {
    if (el && !dividerRefs.current.includes(el)) {
      dividerRefs.current.push(el);
    }
  };

  return (
    <>
      <style jsx>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>

      <div className="relative z-10 text-center py-16">
        <h1
          ref={titleRef}
          className="text-7xl font-black mb-6"
          style={{
            background:
              "linear-gradient(45deg, #ff0080, #00ffff, #ff4000, #8000ff)",
            backgroundSize: "400% 400%",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            animation: "gradientShift 3s ease infinite"
          }}
        >
          Mobile Shop
        </h1>

        <div className="flex justify-center mb-6">
          <div className="px-6 py-2 border border-cyan-400 bg-black/50 backdrop-blur-sm rounded-full">
            <span className="text-cyan-400 font-mono text-sm tracking-wider">
              {">"} NEXT_GEN_DEVICES.EXE
            </span>
          </div>
        </div>

        <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 font-mono">
          Enter the matrix of mobile technology. Premium devices for the digital elite.
        </p>

        {/* Neon Dividers */}
        <div className="flex justify-center space-x-4 mb-4">
          {["#ff0080", "#00ffff", "#ff4000"].map((color, i) => (
            <div
              key={i}
              ref={addToDividerRefs}
              className="w-16 h-1 rounded-full"
              style={{
                background: color,
                boxShadow: `0 0 10px ${color}`,
                transformOrigin: "center"
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
