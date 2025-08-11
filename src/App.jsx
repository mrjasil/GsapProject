// App.js
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { mobiles } from "./data";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import MatrixBackground from "./components/MatrixBackground";
import NeonGrid from "./components/NeonGrid";
import FloatingNeonShapes from "./components/FloatingNeonShapes";

export default function App() {
  const headerRef = useRef(null);
  const cardsRef = useRef([]);
  const bgCirclesRef = useRef([]);

  useEffect(() => {
    // Timeline for smooth intro
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(headerRef.current, {
      opacity: 0,
      y: -50,
      duration: 0.8,
    })
      .from(
        cardsRef.current,
        {
          opacity: 0,
          y: 50,
          rotateX: 30,
          duration: 0.8,
          stagger: 0.2,
        },
        "-=0.4"
      )
      .from(
        bgCirclesRef.current,
        {
          opacity: 0,
          scale: 0.5,
          duration: 1,
          stagger: 0.2,
        },
        "-=0.6"
      );

    // Background ambient circles pulsing forever
    gsap.to(bgCirclesRef.current, {
      scale: 1.1,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Deep space background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-purple-900/50"></div>

      {/* Matrix Rain Effect */}
      <MatrixBackground />

      {/* Neon Grid */}
      <NeonGrid />

      {/* Floating Neon Shapes */}
      <FloatingNeonShapes />

      {/* Ambient light spots */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 3 }}
      >
        {["top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10",
          "top-3/4 right-1/4 w-80 h-80 bg-pink-500/10",
          "bottom-1/4 left-3/4 w-72 h-72 bg-purple-500/10"
        ].map((classes, i) => (
          <div
            key={i}
            ref={(el) => (bgCirclesRef.current[i] = el)}
            className={`absolute rounded-full blur-3xl animate-pulse ${classes}`}
            style={{ animationDelay: `${i * 2}s` }}
          ></div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <div ref={headerRef}>
          <Header />
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {mobiles.map((mobile, i) => (
              <div
                key={mobile.id}
                ref={(el) => (cardsRef.current[i] = el)}
              >
                <ProductCard mobile={mobile} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom scanner effect */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60"
        style={{ zIndex: 15 }}
      >
        <div className="w-full h-full bg-cyan-400 animate-pulse"></div>
      </div>
    </div>
  );
}
