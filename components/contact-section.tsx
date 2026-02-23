"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Github, Linkedin, Mail, MapPin, Send, Sparkles } from "lucide-react";

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/Daksh209",
    username: "@Daksh209",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/daksh-bhargava-0a75302a9",
    username: "Daksh Bhargava",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:dakshbhargava2005@gmail.com",
    username: "dakshbhargava2005@gmail.com",
  },
];

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-32 px-6 relative overflow-hidden"
    >
      {/* Dramatic background */}
      <div className="absolute inset-0">
        {/* Radial gradient that follows mouse */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-3xl transition-all duration-500 ease-out pointer-events-none"
          style={{
            left: mousePosition.x - 300,
            top: mousePosition.y - 300,
            background: "radial-gradient(circle, rgba(45, 212, 191, 0.15) 0%, transparent 70%)",
          }}
        />

        {/* Background gradient layers */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 0%, rgba(45, 212, 191, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 0% 100%, rgba(56, 189, 248, 0.08) 0%, transparent 50%),
              radial-gradient(ellipse at 100% 100%, rgba(139, 92, 246, 0.08) 0%, transparent 50%)
            `,
          }}
        />

        {/* Animated particles */}
        {mounted && (
          <div className="absolute inset-0">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "absolute rounded-full transition-all duration-1000",
                  isVisible ? "opacity-100" : "opacity-0"
                )}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${Math.random() * 4 + 2}px`,
                  height: `${Math.random() * 4 + 2}px`,
                  background: i % 3 === 0 ? "rgba(45, 212, 191, 0.3)" : i % 3 === 1 ? "rgba(56, 189, 248, 0.2)" : "rgba(139, 92, 246, 0.2)",
                  animation: `floatParticle ${5 + Math.random() * 5}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 5}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Decorative rings */}
        {mounted && (
          <>
            <div
              className={cn(
                "absolute top-1/4 left-1/4 w-64 h-64 rounded-full border border-primary/10 transition-all duration-1000",
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
              )}
              style={{ animation: "pulse 4s ease-in-out infinite" }}
            />
            <div
              className={cn(
                "absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full border border-cyan-400/10 transition-all duration-1000 delay-300",
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
              )}
              style={{ animation: "pulse 5s ease-in-out infinite" }}
            />
          </>
        )}

        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-primary/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-cyan-400/5 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto relative text-center">
        <div
          className={cn(
            "transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <h2 className="text-sm font-mono text-primary tracking-wider">
              — CONTACT
            </h2>
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
          </div>

          <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              {"Let's work together"}
            </span>
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>

          {/* Enhanced CTA Button */}
          <a
            href="mailto:dakshbhargava2005@gmail.com"
            className={cn(
              "group relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-medium transition-all duration-300 overflow-hidden",
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            )}
            style={{ transitionDelay: "200ms" }}
          >
            {/* Button background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-cyan-400 transition-all duration-300 group-hover:scale-105" />

            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Glow */}
            <div className="absolute inset-0 rounded-full blur-xl bg-gradient-to-r from-primary to-cyan-400 opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10" />

            <span className="relative text-primary-foreground font-semibold">Get in touch</span>
            <Send className="relative w-4 h-4 text-primary-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>

          {/* Location */}
          <div
            className={cn(
              "flex items-center justify-center gap-2 mt-8 text-muted-foreground",
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            )}
            style={{ transitionDelay: "300ms" }}
          >
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm">Noida, India</span>
          </div>

          {/* Social links with enhanced styling */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-16">
            {socialLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group relative flex items-center gap-3 px-5 py-3 rounded-xl bg-card/30 backdrop-blur-sm border border-border/50 hover:border-primary/50 overflow-hidden transition-all duration-300 hover:-translate-y-1",
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                )}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <link.icon className="relative w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                <div className="relative text-left">
                  <p className="text-xs text-muted-foreground">{link.label}</p>
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                    {link.username}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          className={cn(
            "mt-24 pt-8 border-t border-border/50",
            isVisible ? "opacity-100" : "opacity-0"
          )}
          style={{ transitionDelay: "700ms", transition: "opacity 1s" }}
        >
          <p className="text-muted-foreground text-sm">
            Designed & Built by{" "}
            <span className="text-primary">Daksh Bhargava</span>
          </p>
          <p className="text-muted-foreground/50 text-xs mt-2">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes floatParticle {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(10px, -10px); }
          50% { transform: translate(-5px, -20px); }
          75% { transform: translate(-10px, -10px); }
        }
        @keyframes gradient {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        .animate-gradient {
          animation: gradient 3s linear infinite;
        }
      `}</style>
    </section>
  );
}
