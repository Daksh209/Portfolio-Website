"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Briefcase, Trophy, Sparkles } from "lucide-react";

const experiences = [
  {
    type: "work",
    title: "Machine Learning Intern",
    company: "Internship Studio",
    period: "Dec 2025 - Jan 2026",
    description: "Completed a hands-on Machine Learning internship, working on data preprocessing, exploratory data analysis, and end-to-end ML workflows.",
    skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
  },
  {
    
    type: "work",
    title: "AI Intern",
    company: "Bleep",
    period: "Jun 2025 - Sep 2025",
    description:
      "Focused on Artificial Intelligence, enhancing technical and professional skills through mentorship and hands-on training.",
    skills: ["AI", "Machine Learning", "Python"],
  },
  {
    type: "work",
    title: "Full Stack Intern",
    company: "1stop",
    period: "Mar 2025 - Apr 2025",
    description:
      "Acquired full stack web development expertise through intensive training and real-world project experience.",
    skills: ["HTML", "CSS", "JavaScript", "SQL"],
  },
];

const hackathons = [
  { name: "Smart India Hackathon 2024", achievement: "Top 10 at College" },
  { name: "Smart India Hackathon 2025", achievement: "Internal Selection" },
  { name: "GeeksforGeeks Hackathon", achievement: "Team Collaboration" },
  { name: "HackIndia Hackathon", achievement: "Innovative Solutions" },
  { name: "Hackhound 3.0", achievement: "Problem Solving" },
  { name: "Autocoder Hackathon", achievement: "Technical Skills" },
  { name: "Prompt Rush Hackathon", achievement: "Creative Solutions" },
];

export function ExperienceSection() {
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
      { threshold: 0.1 }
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
      id="experience"
      className="py-32 px-6 relative overflow-hidden"
    >
      {/* Dynamic background with wave pattern */}
      <div className="absolute inset-0">
        {/* Gradient overlay that shifts */}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: `
              radial-gradient(ellipse at ${20 + mousePosition.x * 30}% ${30 + mousePosition.y * 30}%, rgba(16, 185, 129, 0.08) 0%, transparent 50%),
              radial-gradient(ellipse at ${80 - mousePosition.x * 20}% ${70 - mousePosition.y * 20}%, rgba(45, 212, 191, 0.06) 0%, transparent 50%),
              linear-gradient(180deg, transparent 0%, rgba(45, 212, 191, 0.02) 50%, transparent 100%)
            `,
          }}
        />

        {/* Animated wave SVG */}
        {mounted && (
          <svg
            className="absolute bottom-0 left-0 w-full h-64 opacity-10"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(45, 212, 191)" />
                <stop offset="50%" stopColor="rgb(56, 189, 248)" />
                <stop offset="100%" stopColor="rgb(45, 212, 191)" />
              </linearGradient>
            </defs>
            <path
              fill="url(#waveGradient)"
              className="animate-wave"
              d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,138.7C672,128,768,160,864,181.3C960,203,1056,213,1152,197.3C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
        )}

        {/* Floating sparkles */}
        {mounted && (
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 20 }).map((_, i) => (
              <Sparkles
                key={i}
                className={cn(
                  "absolute text-primary/20 transition-all duration-1000",
                  isVisible ? "opacity-100" : "opacity-0"
                )}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${Math.random() * 16 + 8}px`,
                  height: `${Math.random() * 16 + 8}px`,
                  animationDelay: `${i * 0.2}s`,
                  animation: isVisible ? `float ${3 + Math.random() * 2}s ease-in-out infinite` : "none",
                }}
              />
            ))}
          </div>
        )}

        {/* Vertical timeline decoration */}
        <div
          className={cn(
            "absolute left-1/2 top-0 bottom-0 w-px transition-all duration-1000",
            isVisible ? "opacity-10" : "opacity-0"
          )}
          style={{
            background: "linear-gradient(180deg, transparent, rgb(45, 212, 191), transparent)",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative">
        <div
          className={cn(
            "transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <h2 className="text-sm font-mono text-primary mb-4 tracking-wider">
            — EXPERIENCE
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-16">
            Where I&apos;ve worked
          </h3>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Work Experience */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 rounded-lg bg-primary/10 animate-pulse">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground">
                  Internships
                </h4>
              </div>

              <div className="relative">
                {/* Animated timeline line */}
                <div
                  className={cn(
                    "absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent transition-all duration-1000",
                    isVisible ? "scale-y-100" : "scale-y-0"
                  )}
                  style={{ transformOrigin: "top" }}
                />

                <div className="space-y-8">
                  {experiences.map((exp, index) => (
                    <div
                      key={exp.title}
                      className={cn(
                        "relative pl-10 transition-all duration-700",
                        isVisible
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-10"
                      )}
                      style={{ transitionDelay: `${index * 200}ms` }}
                    >
                      {/* Animated timeline dot */}
                      <div className="absolute left-0 top-2 w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center group">
                        <div className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform duration-300" />
                        <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-20" />
                      </div>

                      <div className="group p-6 rounded-xl bg-card/30 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-card/50 transition-all duration-300 hover:translate-x-2">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-primary px-2 py-1 rounded-full bg-primary/10">
                            {exp.period}
                          </span>
                        </div>
                        <h5 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                          {exp.title}
                        </h5>
                        <p className="text-primary/80 text-sm mb-3">
                          {exp.company}
                        </p>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary border border-primary/20"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Hackathons with hover effects */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 rounded-lg bg-amber-500/10">
                  <Trophy className="w-5 h-5 text-amber-500" />
                </div>
                <h4 className="text-xl font-semibold text-foreground">
                  Hackathons
                </h4>
              </div>

              <div className="grid gap-3">
                {hackathons.map((hackathon, index) => (
                  <div
                    key={hackathon.name}
                    className={cn(
                      "group relative p-4 rounded-lg bg-card/30 backdrop-blur-sm border border-border/50 hover:border-amber-500/50 overflow-hidden transition-all duration-300 cursor-default",
                      isVisible
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 translate-x-10"
                    )}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {/* Shimmer effect on hover */}
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent" />

                    <div className="relative flex items-center justify-between">
                      <h5 className="text-foreground font-medium group-hover:text-amber-400 transition-colors duration-300">
                        {hackathon.name}
                      </h5>
                      <span className="text-xs text-muted-foreground px-2 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
                        {hackathon.achievement}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section transition */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <style jsx>{`
        @keyframes wave {
          0%, 100% { d: path("M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,138.7C672,128,768,160,864,181.3C960,203,1056,213,1152,197.3C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"); }
          50% { d: path("M0,192L48,181.3C96,171,192,149,288,160C384,171,480,213,576,224C672,235,768,213,864,192C960,171,1056,149,1152,160C1248,171,1344,213,1392,234.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        .animate-wave {
          animation: wave 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
