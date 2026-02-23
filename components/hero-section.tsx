"use client";

import { useEffect, useState, useRef } from "react";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const roles = [
  "Full Stack Developer",
  "AI Enthusiast",
  "Machine Learning Engineer",
  "Problem Solver",
];

interface Star {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const starsRef = useRef<Star[]>([]);
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    setMounted(true);
    // Initialize stars
    starsRef.current = Array.from({ length: 100 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.02 + 0.01,
      opacity: Math.random() * 0.8 + 0.2,
      twinkleSpeed: Math.random() * 2 + 1,
      twinkleOffset: Math.random() * Math.PI * 2,
    }));
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Animate stars
  useEffect(() => {
    if (!mounted) return;
    const interval = setInterval(() => {
      forceUpdate((n) => n + 1);
    }, 50);
    return () => clearInterval(interval);
  }, [mounted]);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(currentRole.slice(0, displayText.length - 1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const time = Date.now() / 1000;

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{
            background: `
              radial-gradient(ellipse at ${30 + mousePosition.x * 40}% ${30 + mousePosition.y * 40}%, rgba(45, 212, 191, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse at ${70 - mousePosition.x * 20}% ${70 - mousePosition.y * 20}%, rgba(56, 189, 248, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 100%, rgba(99, 102, 241, 0.08) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      {/* Animated stars */}
      {mounted && (
        <div className="absolute inset-0">
          {starsRef.current.map((star, i) => {
            const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.5 + 0.5;
            return (
              <div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity * twinkle,
                  boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, ${twinkle * 0.5})`,
                  transform: `translate(${mousePosition.x * -10}px, ${mousePosition.y * -10}px)`,
                  transition: "transform 0.3s ease-out",
                }}
              />
            );
          })}
        </div>
      )}

      {/* Floating geometric shapes */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden">
          {/* Rotating ring */}
          <div
            className="absolute top-20 right-20 w-64 h-64 border border-primary/20 rounded-full"
            style={{
              transform: `rotate(${time * 10}deg)`,
              animation: "pulse 4s ease-in-out infinite",
            }}
          />
          <div
            className="absolute top-24 right-24 w-56 h-56 border border-primary/10 rounded-full"
            style={{
              transform: `rotate(${-time * 15}deg)`,
            }}
          />

          {/* Floating triangles */}
          <svg
            className="absolute bottom-32 left-20 w-24 h-24 text-primary/10"
            style={{
              transform: `translateY(${Math.sin(time) * 20}px) rotate(${time * 20}deg)`,
            }}
            viewBox="0 0 100 100"
          >
            <polygon points="50,10 90,90 10,90" fill="currentColor" />
          </svg>

          {/* Animated lines */}
          <div
            className="absolute top-1/3 left-10 w-32 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
            style={{
              transform: `scaleX(${Math.sin(time * 2) * 0.5 + 1})`,
            }}
          />
          <div
            className="absolute bottom-1/3 right-10 w-48 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent"
            style={{
              transform: `scaleX(${Math.cos(time * 1.5) * 0.5 + 1})`,
            }}
          />

          {/* Hexagon */}
          <svg
            className="absolute top-1/2 right-32 w-20 h-20 text-cyan-400/10"
            style={{
              transform: `translateY(${Math.cos(time * 0.8) * 15}px) rotate(${time * 5}deg)`,
            }}
            viewBox="0 0 100 100"
          >
            <polygon
              points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>

          {/* Dots pattern */}
          <div className="absolute bottom-20 right-40 grid grid-cols-5 gap-3 opacity-20">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-primary"
                style={{
                  opacity: Math.sin(time * 2 + i * 0.2) * 0.5 + 0.5,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(45, 212, 191, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(45, 212, 191, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          transform: `perspective(1000px) rotateX(60deg) translateY(-50%)`,
          transformOrigin: "center top",
        }}
      />

      {/* Gradient line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div
          className={cn(
            "transition-all duration-1000",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          {/* Animated badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-primary text-sm font-medium">Available for opportunities</span>
          </div>

          <p className="text-primary font-mono text-sm mb-4 tracking-wider animate-in fade-in slide-in-from-bottom-4 duration-700">
            Hello, I&apos;m
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            <span className="bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text">
              Daksh Bhargava
            </span>
          </h1>
          <div className="h-12 md:h-16 flex items-center justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <span className="text-xl md:text-3xl text-muted-foreground font-light">
              {displayText}
              <span className="animate-pulse text-primary">|</span>
            </span>
          </div>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mt-8 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            Results-driven technology enthusiast with a strong foundation in
            programming and a knack for problem-solving.
          </p>

          {/* Resume button */}
          <div className="mt-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-600">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button 
                size="lg" 
                className="group relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base font-medium rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <FileText className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                  View Resume
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-cyan-400 to-primary bg-[length:200%_100%] opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300" />
              </Button>
            </a>
          </div>

          {/* Social links with glow effect */}
          <div className="flex items-center justify-center gap-6 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
            {[
              { icon: Github, href: "https://github.com/Daksh209", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/daksh-bhargava-0a75302a9", label: "LinkedIn" },
              { icon: Mail, href: "mailto:dakshbhargava2005@gmail.com", label: "Email" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-3 rounded-full border border-border bg-card/50 backdrop-blur-sm hover:bg-primary/10 hover:border-primary transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/20"
              >
                <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                <span className="sr-only">{social.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <span className="text-xs font-mono tracking-wider">SCROLL</span>
          <div className="w-6 h-10 rounded-full border-2 border-current flex items-start justify-center p-1">
            <div className="w-1.5 h-3 rounded-full bg-current animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
}
