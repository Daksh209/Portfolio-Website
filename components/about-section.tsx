"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { GraduationCap, MapPin, Languages } from "lucide-react";

const stats = [
  { value: "7+", label: "Hackathons" },
  { value: "11+", label: "Projects" },
  { value: "3", label: "Internships" },
  { value: "3", label: "Languages" },
];

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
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
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-32 px-6 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {/* Moving gradient blobs */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-3xl transition-all duration-700"
          style={{
            top: "10%",
            right: "-10%",
            background: "radial-gradient(circle, rgba(45, 212, 191, 0.08) 0%, transparent 70%)",
            transform: `translate(${mousePosition.x * -30}px, ${mousePosition.y * -30}px)`,
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full blur-3xl transition-all duration-700"
          style={{
            bottom: "10%",
            left: "-5%",
            background: "radial-gradient(circle, rgba(56, 189, 248, 0.06) 0%, transparent 70%)",
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
          }}
        />

        {/* Floating code brackets */}
        <div
          className={cn(
            "absolute top-20 left-20 text-6xl font-mono text-primary/10 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
          )}
          style={{ transform: `translateY(${mousePosition.y * 20}px)` }}
        >
          {"</>"}
        </div>
        <div
          className={cn(
            "absolute bottom-32 right-20 text-5xl font-mono text-cyan-400/10 transition-all duration-1000 delay-300",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          {"{ }"}
        </div>

        {/* Decorative lines */}
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="rgb(45, 212, 191)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <line
            x1="0"
            y1="20%"
            x2="100%"
            y2="20%"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            className={cn(
              "transition-all duration-1000 delay-500",
              isVisible ? "opacity-100" : "opacity-0"
            )}
            style={{
              strokeDasharray: "1000",
              strokeDashoffset: isVisible ? "0" : "1000",
              transition: "stroke-dashoffset 2s ease-out",
            }}
          />
        </svg>

        {/* Dot matrix pattern */}
        <div className="absolute top-1/4 right-10 grid grid-cols-8 gap-4 opacity-10">
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "w-1 h-1 rounded-full bg-primary transition-all duration-500",
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"
              )}
              style={{ transitionDelay: `${i * 30}ms` }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative">
        <div
          className={cn(
            "transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <h2 className="text-sm font-mono text-primary mb-4 tracking-wider">
            — ABOUT
          </h2>
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                Building innovative solutions at the intersection of{" "}
                <span className="text-primary">AI</span> and{" "}
                <span className="text-cyan-400">web development</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I&apos;m a Computer Science student at SRM Institute of Science
                and Technology, passionate about creating technology that makes
                a difference. My journey spans from AI-powered applications to
                full-stack web solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With experience in multiple hackathons and internships,
                I&apos;ve developed a strong foundation in collaborative
                problem-solving and rapid prototyping. I thrive in environments
                that challenge me to learn and innovate.
              </p>

              {/* Info cards with glassmorphism */}
              <div className="grid gap-4 mt-8">
                {[
                  { icon: GraduationCap, title: "Education", value: "B.Tech Computer Science, SRM (Expected 2027)" },
                  { icon: MapPin, title: "Location", value: "Noida, India" },
                  { icon: Languages, title: "Languages", value: "Hindi, English (C1), French (B2)" },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className={cn(
                      "group flex items-center gap-4 p-4 rounded-xl bg-card/30 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-card/50 transition-all duration-500 hover:translate-x-2",
                      isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                    )}
                    style={{ transitionDelay: `${index * 150 + 300}ms` }}
                  >
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        {item.title}
                      </p>
                      <p className="text-foreground font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats grid with animated borders */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={cn(
                    "group relative p-8 rounded-2xl bg-card/30 backdrop-blur-sm border border-border/50 overflow-hidden transition-all duration-500 hover:scale-105",
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  )}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Animated border gradient */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        background: "linear-gradient(45deg, transparent, rgba(45, 212, 191, 0.3), transparent)",
                        backgroundSize: "200% 200%",
                        animation: "borderGlow 2s linear infinite",
                      }}
                    />
                  </div>

                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative">
                    <p className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-primary to-cyan-400 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </p>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section transition line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <style jsx>{`
        @keyframes borderGlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </section>
  );
}
