"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    skills: ["Artificial Intelligence", "Machine Learning", "Computer Vision", "NLP"],
    color: "from-cyan-500 to-teal-500",
    bgColor: "rgba(45, 212, 191, 0.1)",
  },
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    color: "from-blue-500 to-indigo-500",
    bgColor: "rgba(59, 130, 246, 0.1)",
  },
  {
    title: "Backend",
    skills: ["Python", "PHP", "SQL", "Node.js"],
    color: "from-emerald-500 to-green-500",
    bgColor: "rgba(16, 185, 129, 0.1)",
  },
  {
    title: "Programming",
    skills: ["C++", "C", "Python", "JavaScript"],
    color: "from-orange-500 to-amber-500",
    bgColor: "rgba(249, 115, 22, 0.1)",
  },
];

const allSkills = [
  "Python", "JavaScript", "C++", "C", "HTML", "CSS", "PHP", "SQL",
  "React", "AI", "ML", "Computer Vision", "Full Stack"
];

export function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-32 px-6 relative overflow-hidden"
    >
      {/* Background with animated circuit pattern */}
      <div className="absolute inset-0">
        {/* Large pulsing orb */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full blur-3xl animate-pulse"
          style={{
            background: "radial-gradient(circle, rgba(45, 212, 191, 0.05) 0%, transparent 60%)",
          }}
        />

        {/* Animated hexagon grid */}
        {mounted && (
          <svg className="absolute inset-0 w-full h-full opacity-5">
            <defs>
              <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
                <polygon
                  points="25,0 50,14.4 50,38.4 25,52.8 0,38.4 0,14.4"
                  fill="none"
                  stroke="rgb(45, 212, 191)"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hexagons)" />
          </svg>
        )}

        {/* Floating tech icons */}
        {mounted && (
          <>
            <div
              className={cn(
                "absolute top-20 left-[15%] text-4xl font-mono text-primary/20 transition-all duration-1000",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
              )}
            >
              {"<AI/>"}
            </div>
            <div
              className={cn(
                "absolute top-40 right-[20%] text-3xl font-mono text-cyan-400/15 transition-all duration-1000 delay-300",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
              )}
            >
              {"def()"}
            </div>
            <div
              className={cn(
                "absolute bottom-40 left-[10%] text-3xl font-mono text-emerald-400/15 transition-all duration-1000 delay-500",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
            >
              {"=>"}
            </div>
          </>
        )}

        {/* Animated data streams */}
        <div className="absolute left-0 top-1/4 h-px w-full overflow-hidden">
          <div
            className={cn(
              "h-full bg-gradient-to-r from-transparent via-primary/50 to-transparent",
              isVisible ? "animate-dataStream" : ""
            )}
            style={{ width: "30%" }}
          />
        </div>
        <div className="absolute right-0 bottom-1/3 h-px w-full overflow-hidden">
          <div
            className={cn(
              "h-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent ml-auto",
              isVisible ? "animate-dataStreamReverse" : ""
            )}
            style={{ width: "40%" }}
          />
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
            — SKILLS
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-16">
            Technologies I work with
          </h3>

          {/* Skill categories with enhanced visuals */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className={cn(
                  "group relative p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border/50 overflow-hidden transition-all duration-500 hover:border-primary/50",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                )}
                style={{ transitionDelay: `${categoryIndex * 100}ms` }}
                onMouseEnter={() => setHoveredIndex(categoryIndex)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Animated gradient background */}
                <div
                  className={cn(
                    "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                    `bg-gradient-to-br ${category.color}`
                  )}
                  style={{ opacity: hoveredIndex === categoryIndex ? 0.1 : 0 }}
                />

                {/* Corner accent */}
                <div
                  className={cn(
                    "absolute top-0 right-0 w-20 h-20 transition-all duration-500",
                    "bg-gradient-to-bl from-primary/20 to-transparent",
                    hoveredIndex === categoryIndex ? "scale-150" : "scale-100"
                  )}
                />

                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={cn(
                        "w-1 h-8 rounded-full bg-gradient-to-b",
                        category.color
                      )}
                    />
                    <h4 className="text-lg font-semibold text-foreground">
                      {category.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skill}
                        className={cn(
                          "px-3 py-1.5 text-sm rounded-full bg-secondary/30 text-secondary-foreground border border-border/50 hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 cursor-default hover:scale-105",
                          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                        )}
                        style={{
                          transitionDelay: `${categoryIndex * 100 + skillIndex * 50 + 200}ms`,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced scrolling skills banner */}
          <div className="relative overflow-hidden py-8 rounded-2xl bg-card/20 border border-border/30">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

            {/* Double row for visual interest */}
            <div className="flex flex-col gap-4">
              <div className="flex gap-4 animate-scroll">
                {[...allSkills, ...allSkills].map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="px-6 py-3 text-sm font-medium rounded-full border border-border/50 bg-card/50 text-muted-foreground whitespace-nowrap hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 animate-scrollReverse">
                {[...allSkills.reverse(), ...allSkills].map((skill, index) => (
                  <span
                    key={`${skill}-rev-${index}`}
                    className="px-6 py-3 text-sm font-medium rounded-full border border-primary/30 bg-primary/5 text-primary/80 whitespace-nowrap hover:border-primary hover:text-primary hover:bg-primary/10 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section transition */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @keyframes dataStream {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        @keyframes dataStreamReverse {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-400%); }
        }
        .animate-scroll {
          animation: scroll 25s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
        .animate-scrollReverse {
          animation: scrollReverse 30s linear infinite;
        }
        .animate-scrollReverse:hover {
          animation-play-state: paused;
        }
        .animate-dataStream {
          animation: dataStream 8s linear infinite;
        }
        .animate-dataStreamReverse {
          animation: dataStreamReverse 10s linear infinite;
        }
      `}</style>
    </section>
  );
}
