"use client";

import { useEffect, useState } from "react";

export function GradientOrbs() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = window.scrollY / scrollHeight;
      setScrollProgress(progress);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  // Colors shift based on scroll position
  const hue1 = 180 + scrollProgress * 60; // Teal to blue
  const hue2 = 200 + scrollProgress * 80; // Blue to purple
  const hue3 = 160 + scrollProgress * 100; // Green to teal

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Large gradient orb - top right */}
      <div
        className="absolute w-[800px] h-[800px] rounded-full blur-3xl transition-all duration-1000 ease-out"
        style={{
          top: `${-200 + scrollProgress * 300}px`,
          right: `${-200 - scrollProgress * 100}px`,
          background: `radial-gradient(circle, hsla(${hue1}, 70%, 50%, 0.15) 0%, transparent 70%)`,
        }}
      />

      {/* Medium gradient orb - left side */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-3xl transition-all duration-1000 ease-out"
        style={{
          top: `${400 + scrollProgress * 800}px`,
          left: `${-150 + scrollProgress * 50}px`,
          background: `radial-gradient(circle, hsla(${hue2}, 60%, 45%, 0.12) 0%, transparent 70%)`,
        }}
      />

      {/* Small accent orb - bottom right */}
      <div
        className="absolute w-[400px] h-[400px] rounded-full blur-2xl transition-all duration-1000 ease-out"
        style={{
          bottom: `${200 - scrollProgress * 400}px`,
          right: `${100 + scrollProgress * 200}px`,
          background: `radial-gradient(circle, hsla(${hue3}, 65%, 55%, 0.1) 0%, transparent 70%)`,
        }}
      />

      {/* Moving accent orb */}
      <div
        className="absolute w-[300px] h-[300px] rounded-full blur-2xl transition-all duration-700 ease-out"
        style={{
          top: `${600 + scrollProgress * 1200}px`,
          right: `${300 - scrollProgress * 200}px`,
          background: `radial-gradient(circle, hsla(${hue1 + 30}, 70%, 50%, 0.08) 0%, transparent 70%)`,
        }}
      />

      {/* Extra decorative orb */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-3xl transition-all duration-1000 ease-out"
        style={{
          top: `${1500 + scrollProgress * 600}px`,
          left: `${200 - scrollProgress * 100}px`,
          background: `radial-gradient(circle, hsla(${hue2 + 20}, 55%, 50%, 0.1) 0%, transparent 70%)`,
        }}
      />
    </div>
  );
}
