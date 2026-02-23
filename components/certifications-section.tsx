"use client";

import React from "react"

import { useState, useEffect, useRef, useCallback } from "react";
import { Award, X, ZoomIn, Upload, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const certifications = [
  {
    id: 1,
    title: "Internship Certificate",
    issuer: "1stop.ai",
    image: "/certificates/1stop_internship_certificate.jpeg",
  },
  {
    id: 2,
    title: "Internship Completion Certificate",
    issuer: "Bleep Education",
    image: "/certificates/ai_internship_certificate.jpeg",
  },
  {
    id: 3,
    title: "Experience Certificate",
    issuer: "Bleep Education",
    image: "/certificates/experience_ai_certificate.jpeg",
  },
  {
    id: 4,
    title: "Training Completion Certificate",
    issuer: "Bleep Education",
    image: "/certificates/training_ai_certificate.jpeg",
  },
  {
    id: 5,
    title: "Certificate of Internship",
    issuer: "Internship Studio",
    image: "/certificates/internship_studio_certificate.jpg",
  },{
    id: 6,
    title: "Certificate of Training",
    issuer: "Internship Studio",
    image:"/certificates/internship_studio_training_certificate.jpg",
  },
  {
    id: 7,
    title: "Certificate of Achievement",
    issuer: "Hackhound 3.0 Hackathon",
    image: "/certificates/Hackhound_3.0.jpeg",
  },
  {
    id: 8,
    title: "Certificate of Participation",
    issuer: "Internship Common Aptitude Test",
    image: "/certificates/Aptitude.jpeg",
  },
  {
    id: 9,
    title: "Certification of Completion",
    issuer: "Udemy",
    image: "/certificates/course_ai.jpeg",
  },
  {
    id: 10,
    title: "Certificate of Accomplishment",
    issuer: "HackerRank",
    image: "/certificates/Java_certificate.jpeg",
  },
];

export function CertificationsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [itemsPerView, setItemsPerView] = useState(3);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Calculate items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  const maxIndex = Math.max(0, certifications.length - itemsPerView);

  // Reset index when items per view changes
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  useEffect(() => {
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
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (section) {
        section.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
      }
    };

    if (selectedCert) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [selectedCert]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0 && !isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => prev - 1);
      setTimeout(() => {
        setIsAnimating(false);
      }, 500);
    }
  }, [currentIndex, isAnimating]);

  const handleNext = useCallback(() => {
    if (currentIndex < maxIndex && !isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => prev + 1);
      setTimeout(() => {
        setIsAnimating(false);
      }, 500);
    }
  }, [currentIndex, maxIndex, isAnimating]);

  const goToIndex = (index: number) => {
    if (index !== currentIndex && !isAnimating && index >= 0 && index <= maxIndex) {
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => {
        setIsAnimating(false);
      }, 500);
    }
  };

  // Touch handlers for swipe
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  // Calculate card width based on items per view
  const getCardWidth = () => {
    if (itemsPerView === 1) return "100%";
    if (itemsPerView === 2) return "calc(50% - 12px)";
    return "calc(33.333% - 16px)";
  };

  const getTranslateX = () => {
    const gapSize = 24; // gap-6 = 24px
    if (itemsPerView === 1) {
      return `calc(-${currentIndex * 100}% - ${currentIndex * gapSize}px)`;
    }
    if (itemsPerView === 2) {
      return `calc(-${currentIndex * 50}% - ${currentIndex * (gapSize / 2)}px)`;
    }
    return `calc(-${currentIndex * 33.333}% - ${currentIndex * (gapSize / 3)}px)`;
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="certifications"
        className="min-h-screen py-16 sm:py-20 lg:py-24 px-4 relative overflow-hidden"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-30 hidden sm:block"
            style={{
              background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(20, 184, 166, 0.15) 0%, transparent 50%)`,
            }}
          />

          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float hidden sm:block"
              style={{
                left: `${10 + i * 15}%`,
                top: `${15 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + i * 0.5}s`,
              }}
            >
              <Award
                className="text-primary/10"
                style={{
                  width: `${20 + i * 4}px`,
                  height: `${20 + i * 4}px`,
                }}
              />
            </div>
          ))}

          <div className="absolute inset-0 opacity-[0.03]">
            <svg className="w-full h-full">
              <defs>
                <pattern
                  id="cert-grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    className="text-primary"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#cert-grid)" />
            </svg>
          </div>

          <div
            className="absolute w-64 sm:w-96 h-64 sm:h-96 rounded-full blur-3xl animate-pulse"
            style={{
              background: "radial-gradient(circle, rgba(20, 184, 166, 0.08) 0%, transparent 70%)",
              top: "5%",
              right: "-15%",
            }}
          />
          <div
            className="absolute w-48 sm:w-80 h-48 sm:h-80 rounded-full blur-3xl animate-pulse"
            style={{
              background: "radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)",
              bottom: "10%",
              left: "-10%",
              animationDelay: "1s",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <div
            className={cn(
              "text-center mb-10 sm:mb-16 transition-all duration-1000",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 border border-primary/20 mb-4 sm:mb-6">
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
              <span className="text-primary text-xs sm:text-sm font-medium">Achievements</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">
              Certifications
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-4 text-balance">
              Professional certifications and achievements that validate my skills and commitment to continuous learning.
            </p>
          </div>

          {/* Carousel Container */}
          <div
            className={cn(
              "relative transition-all duration-1000 delay-300",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            {/* Navigation Buttons - Desktop */}
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0 || isAnimating}
              className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 z-20",
                "hidden sm:flex",
                "-translate-x-2 lg:-translate-x-6",
                "w-10 h-10 lg:w-12 lg:h-12 rounded-full",
                "bg-card/90 backdrop-blur-md border border-border/50",
                "items-center justify-center",
                "transition-all duration-300",
                "hover:bg-primary/20 hover:border-primary/50 hover:scale-110",
                "disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-card/90",
                "shadow-lg shadow-background/50"
              )}
              aria-label="Previous certificates"
            >
              <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6 text-foreground" />
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex || isAnimating}
              className={cn(
                "absolute right-0 top-1/2 -translate-y-1/2 z-20",
                "hidden sm:flex",
                "translate-x-2 lg:translate-x-6",
                "w-10 h-10 lg:w-12 lg:h-12 rounded-full",
                "bg-card/90 backdrop-blur-md border border-border/50",
                "items-center justify-center",
                "transition-all duration-300",
                "hover:bg-primary/20 hover:border-primary/50 hover:scale-110",
                "disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-card/90",
                "shadow-lg shadow-background/50"
              )}
              aria-label="Next certificates"
            >
              <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 text-foreground" />
            </button>

            {/* Carousel Track */}
            <div 
              ref={carouselRef}
              className="overflow-hidden mx-0 sm:mx-14 lg:mx-16"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div
                className="flex gap-4 sm:gap-6 transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(${getTranslateX()})`,
                }}
              >
                {certifications.map((cert, index) => (
                  <div
                    key={cert.id}
                    className="flex-shrink-0 group relative cursor-pointer"
                    style={{
                      width: getCardWidth(),
                    }}
                    onClick={() => setSelectedCert(cert)}
                  >
                    <div 
                      className={cn(
                        "relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl sm:rounded-2xl overflow-hidden",
                        "hover:border-primary/50 transition-all duration-500",
                        "hover:shadow-xl hover:shadow-primary/10",
                        "sm:hover:-translate-y-2 sm:hover:scale-[1.02]",
                        isVisible && "animate-in fade-in slide-in-from-bottom-4",
                      )}
                      style={{
                        animationDelay: `${400 + index * 100}ms`,
                        animationDuration: "600ms",
                        animationFillMode: "backwards",
                      }}
                    >
                      {/* Certificate Image Holder */}
                      <div className="relative aspect-[4/3] bg-secondary/30 overflow-hidden">
                        {cert.image ? (
                          <img
                            src={cert.image || "/placeholder.svg"}
                            alt={cert.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 sm:gap-3 bg-gradient-to-br from-secondary/50 to-secondary/20">
                            <div className="absolute inset-0 opacity-20">
                              <svg className="w-full h-full">
                                <defs>
                                  <pattern
                                    id={`placeholder-${cert.id}`}
                                    width="16"
                                    height="16"
                                    patternUnits="userSpaceOnUse"
                                  >
                                    <circle cx="2" cy="2" r="1" fill="currentColor" className="text-primary" />
                                  </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill={`url(#placeholder-${cert.id})`} />
                              </svg>
                            </div>
                            <Award className="w-8 h-8 sm:w-12 sm:h-12 text-primary/40 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                            <div className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground/60 text-[10px] sm:text-xs">
                              <Upload className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                              <span>Certificate Image</span>
                            </div>
                          </div>
                        )}

                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                          <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                            <ZoomIn className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                            <span className="text-primary text-xs sm:text-sm font-medium">View</span>
                          </div>
                        </div>

                        {/* Shine effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
                          <div
                            className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
                            style={{
                              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                            }}
                          />
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-3 sm:p-4 lg:p-5">
                        <h3 className="text-foreground font-semibold mb-1.5 sm:mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300 text-sm sm:text-base">
                          {cert.title}
                        </h3>
                        <p className="text-muted-foreground text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2">
                          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary/60 animate-pulse" />
                          {cert.issuer}
                        </p>
                      </div>

                      {/* Corner accent */}
                      <div className="absolute top-0 right-0 w-12 sm:w-16 lg:w-20 h-12 sm:h-16 lg:h-20 overflow-hidden">
                        <div className="absolute top-0 right-0 w-16 sm:w-24 lg:w-28 h-16 sm:h-24 lg:h-28 bg-gradient-to-bl from-primary/20 to-transparent transform rotate-45 translate-x-8 sm:translate-x-10 -translate-y-8 sm:-translate-y-10 group-hover:from-primary/40 transition-colors duration-300" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Navigation */}
            <div className="flex sm:hidden justify-center gap-4 mt-6">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0 || isAnimating}
                className={cn(
                  "w-12 h-12 rounded-full",
                  "bg-card/90 backdrop-blur-md border border-border/50",
                  "flex items-center justify-center",
                  "transition-all duration-300",
                  "active:scale-95",
                  "disabled:opacity-30 disabled:cursor-not-allowed"
                )}
                aria-label="Previous certificates"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex >= maxIndex || isAnimating}
                className={cn(
                  "w-12 h-12 rounded-full",
                  "bg-card/90 backdrop-blur-md border border-border/50",
                  "flex items-center justify-center",
                  "transition-all duration-300",
                  "active:scale-95",
                  "disabled:opacity-30 disabled:cursor-not-allowed"
                )}
                aria-label="Next certificates"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-1.5 sm:gap-2 mt-6 sm:mt-8">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToIndex(index)}
                  className={cn(
                    "transition-all duration-300 rounded-full",
                    currentIndex === index
                      ? "w-6 sm:w-8 h-1.5 sm:h-2 bg-primary"
                      : "w-1.5 sm:w-2 h-1.5 sm:h-2 bg-border hover:bg-primary/50"
                  )}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-4 max-w-[200px] sm:max-w-xs mx-auto px-4">
              <div className="h-0.5 sm:h-1 bg-border/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-cyan-400 transition-all duration-500 ease-out rounded-full"
                  style={{
                    width: `${((currentIndex + 1) / (maxIndex + 1)) * 100}%`,
                  }}
                />
              </div>
              <p className="text-center text-muted-foreground/60 text-[10px] sm:text-xs mt-2">
                {currentIndex + 1} / {maxIndex + 1}
              </p>
            </div>
          </div>

          {/* Bottom decoration */}
          <div
            className={cn(
              "mt-10 sm:mt-16 flex justify-center transition-all duration-1000 delay-700",
              isVisible ? "opacity-100" : "opacity-0"
            )}
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-primary/50" />
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-primary/50" />
              <div className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-primary/50" />
            </div>
          </div>
        </div>
      </section>

      {/* Zoom Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedCert(null)}
        >
          <div className="absolute inset-0 bg-background/95 backdrop-blur-md" />

          <div
            className="relative w-full max-w-4xl max-h-[90vh] animate-in zoom-in-95 slide-in-from-bottom-4 duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute -top-12 sm:-top-14 right-0 p-2.5 sm:p-3 rounded-full bg-secondary/50 hover:bg-secondary border border-border/50 text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110 hover:rotate-90 z-10"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="bg-card border border-border rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-secondary/30">
                {selectedCert.image ? (
                  <img
                    src={selectedCert.image || "/placeholder.svg"}
                    alt={selectedCert.title}
                    className="w-full h-full object-contain animate-in zoom-in-95 duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 sm:gap-4 bg-gradient-to-br from-secondary/50 to-secondary/20">
                    <div className="absolute inset-0 opacity-10">
                      <svg className="w-full h-full">
                        <defs>
                          <pattern
                            id="modal-placeholder"
                            width="30"
                            height="30"
                            patternUnits="userSpaceOnUse"
                          >
                            <circle cx="3" cy="3" r="1.5" fill="currentColor" className="text-primary" />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#modal-placeholder)" />
                      </svg>
                    </div>
                    <Award className="w-16 h-16 sm:w-24 sm:h-24 text-primary/30 animate-pulse" />
                    <div className="text-center px-4">
                      <p className="text-muted-foreground text-base sm:text-lg mb-1 sm:mb-2">Certificate Image Placeholder</p>
                      <p className="text-muted-foreground/60 text-xs sm:text-sm">Add your certificate image to display here</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 sm:p-6 border-t border-border/50 bg-card/50">
                <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">{selectedCert.title}</h3>
                    <p className="text-muted-foreground text-sm sm:text-base">Issued by {selectedCert.issuer}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
