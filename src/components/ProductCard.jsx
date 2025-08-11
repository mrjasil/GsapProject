import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function ProductCard({ mobile, index }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 50, rotateX: 30 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          delay: index * 0.2,
          ease: "power3.out"
        }
      );
    }
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`relative group transition-all duration-500 ${
        isHovered ? "scale-105 z-20" : "z-10"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Holographic border */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500 via-cyan-500 to-purple-500 opacity-75 blur-sm animate-pulse"></div>

      <div className="relative bg-gray-900/90 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 overflow-hidden">
        {/* Circuit pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" viewBox="0 0 100 100">
            <defs>
              <pattern id="circuit" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M10,0 L10,10 M0,10 L20,10"
                  stroke="#00ffff"
                  strokeWidth="0.5"
                  fill="none"
                />
                <circle cx="10" cy="10" r="1" fill="#00ffff" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit)" />
          </svg>
        </div>

        {/* Scan line */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent h-full animate-pulse"></div>

        <div className="relative z-10">
          {/* Product Image */}
          <div className="relative w-44 h-44 mx-auto mb-6 rounded-xl overflow-hidden border border-cyan-400/30">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-400/20"></div>
            <img
              src={mobile.image}
              alt={mobile.name}
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
            />
            {isHovered && (
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-400/20 to-transparent animate-pulse"></div>
            )}
          </div>

          {/* Product Info */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-white mb-2 font-mono tracking-wider">
              {mobile.name}
            </h2>
            <div className="mb-4">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
                {mobile.price}
              </span>
            </div>

            {/* Status Bars */}
            <div className="space-y-2 mb-6 opacity-70">
              <div className="flex justify-between text-xs text-gray-400 font-mono">
                <span>POWER:</span>
                <span className="text-green-400">████████░░</span>
              </div>
              <div className="flex justify-between text-xs text-gray-400 font-mono">
                <span>SPEED:</span>
                <span className="text-cyan-400">█████████░</span>
              </div>
            </div>

            {/* Button */}
            <button className="w-full group relative overflow-hidden bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:from-pink-500 hover:to-purple-500 border border-pink-400/50 hover:border-pink-400">
              <span className="relative z-10 font-mono tracking-wider">Order Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="absolute top-0 left-0 w-full h-0.5 bg-cyan-400 transform -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
