"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ExternalLink, Github, Bot, Eye, Music, MessageSquare, Utensils, Hand, Code, Sparkles, FileText, BookOpen } from "lucide-react";

const projects = [
  {
    title: "AI Chatbot with Contextual Memory",
    description:
      "An AI-powered chatbot that remembers previous interactions and answers contextually for more natural conversations.",
    tags: ["AI", "NLP", "Python"],
    icon: Bot,
    featured: true,
    gradient: "from-cyan-500 to-blue-500",
    github: "https://github.com/Daksh209/AI-Chatbot",
  },
  {
    title: "Face Mask Detection",
    description:
      "Computer vision system that detects whether a person is wearing a mask from camera feeds for safety compliance.",
    tags: ["Computer Vision", "OpenCV", "ML"],
    icon: Eye,
    featured: true,
    gradient: "from-emerald-500 to-teal-500",
    github: "https://github.com/Daksh209/Face-Mask-Detection",
  },
  {
    title: "AI Music Genre Classification",
    description:
      "An AI model that analyzes music and classifies it into genres like Jazz, Rock, Classical, and Hip-Hop.",
    tags: ["ML", "Audio Processing", "Python"],
    icon: Music,
    featured: true,
    gradient: "from-purple-500 to-pink-500",
    github: "https://github.com/Daksh209/AI-Music-Genre-Classification",
  },
  {
    title: "Deaf-Blind Language Recognition",
    description:
      "A collaborative project that identifies hand movements and translates them into letters with audio output.",
    tags: ["Computer Vision", "AI", "Accessibility"],
    icon: Hand,
    featured: true,
    gradient: "from-orange-500 to-red-500",
    github: "https://github.com/Daksh209/Deaf-Blind-Language-Recognition",
  },
  {
    title: "Problem Solving Website",
    description:
      "A platform featuring coding challenges and algorithmic problems to enhance problem-solving skills.",
    tags: ["Full Stack", "Algorithms"],
    icon: Code,
    github: "https://github.com/Daksh209/walkover",
  },
  {
    title: "AI Chatbot Application",
    description:
      "Intelligent conversational AI application with natural language understanding and contextual responses.",
    tags: ["AI", "NLP", "Python"],
    icon: Sparkles,
    github: "https://github.com/Daksh209/AI-Chatbot-Gemini",
  },
  {
    title: "Story Telling Application",
    description:
      "Interactive mystery story platform with branching choices at every step for an engaging narrative experience.",
    tags: ["JavaScript", "UI/UX", "Storytelling"],
    icon: MessageSquare,
    github: "https://github.com/Daksh209/The1Percent",
  },
  {
    title: "OFOS - Food Ordering System",
    description:
      "Online food ordering application with interactive menus, quantity selection, and secure payment gateways.",
    tags: ["Full Stack", "E-commerce", "PHP"],
    icon: Utensils,
    github: "https://github.com/Daksh209/OFOS",
  },
];

export function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section ref={sectionRef} id="projects" className="py-32 px-6 relative overflow-hidden">
      {/* Dynamic background */}
      <div className="absolute inset-0">
        {/* Animated gradient mesh */}
        <div
          className="absolute inset-0 transition-all duration-1000"
          style={{
            background: `
              radial-gradient(ellipse at 20% 30%, rgba(139, 92, 246, 0.08) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 70%, rgba(45, 212, 191, 0.06) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 50%, rgba(59, 130, 246, 0.04) 0%, transparent 60%)
            `,
          }}
        />

        {/* Floating code blocks decoration */}
        {mounted && (
          <>
            <div
              className={cn(
                "absolute top-20 right-[10%] font-mono text-xs text-primary/10 transition-all duration-1000",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
              )}
            >
              <pre className="bg-card/20 p-4 rounded-lg border border-border/20">
{`const ai = async () => {
  return magic;
}`}
              </pre>
            </div>
            <div
              className={cn(
                "absolute bottom-40 left-[5%] font-mono text-xs text-cyan-400/10 transition-all duration-1000 delay-300",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
            >
              <pre className="bg-card/20 p-4 rounded-lg border border-border/20">
{`function build() {
  // create
}`}
              </pre>
            </div>
          </>
        )}

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(45, 212, 191, 1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(45, 212, 191, 1) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Animated orbs */}
        {mounted && (
          <div
            className="absolute w-64 h-64 rounded-full blur-3xl transition-all duration-700"
            style={{
              top: "20%",
              right: "10%",
              background: "radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)",
              transform: `translate(${(mousePosition.x / (typeof window !== 'undefined' ? window.innerWidth : 1) - 0.5) * -30}px, ${(mousePosition.y / (typeof window !== 'undefined' ? window.innerHeight : 1) - 0.5) * -30}px)`,
            }}
          />
        )}
      </div>

      <div className="max-w-6xl mx-auto relative">
        <div
          className={cn(
            "transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <h2 className="text-sm font-mono text-primary mb-4 tracking-wider">
            — PROJECTS
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-16">
            Featured work
          </h3>

          {/* Featured projects with enhanced cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {featuredProjects.map((project, index) => (
              <div
                key={project.title}
                className={cn(
                  "group relative p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border/50 overflow-hidden transition-all duration-500 hover:border-primary/50 hover:-translate-y-2",
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Animated gradient background */}
                <div
                  className={cn(
                    "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br",
                    project.gradient
                  )}
                  style={{ opacity: hoveredIndex === index ? 0.1 : 0 }}
                />

                {/* Top corner glow */}
                <div
                  className={cn(
                    "absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl transition-all duration-500 bg-gradient-to-br",
                    project.gradient,
                    hoveredIndex === index ? "opacity-30 scale-150" : "opacity-0 scale-100"
                  )}
                />

                {/* Card shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />

                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={cn(
                        "p-3 rounded-xl bg-gradient-to-br transition-all duration-300 group-hover:scale-110 group-hover:rotate-3",
                        project.gradient
                      )}
                      style={{ opacity: 0.2 }}
                    >
                      <project.icon className="w-6 h-6 text-foreground" />
                    </div>
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0 hover:text-primary"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github className="w-5 h-5" />
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <h4 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-secondary/30 text-secondary-foreground border border-border/50 group-hover:border-primary/30 group-hover:bg-primary/5 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Other projects with minimal cards */}
          <h4 className="text-lg font-semibold text-foreground mb-6">
            Other notable projects
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherProjects.map((project, index) => (
              <div
                key={project.title}
                className={cn(
                  "group relative p-5 rounded-xl bg-card/20 backdrop-blur-sm border border-border/30 overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:bg-card/40",
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                )}
                style={{ transitionDelay: `${(index + 4) * 100}ms` }}
              >
                {/* Subtle hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/5 to-transparent" />

                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <project.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 hover:text-primary"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github className="w-4 h-4" />
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <h5 className="text-foreground font-medium mb-2 group-hover:text-primary transition-colors duration-300 text-sm">
                    {project.title}
                  </h5>
                  <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section transition */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}
