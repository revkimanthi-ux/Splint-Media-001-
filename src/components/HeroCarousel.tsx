import { useState, useEffect } from "react";
import { Page, CarouselSlide } from "../types";
import { DEFAULT_SLIDES } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, RefreshCw, AlertCircle } from "lucide-react";
import { OptimizedImage } from "./OptimizedImage";

interface HeroCarouselProps {
  setCurrentPage: (page: Page) => void;
  setSelectedCourseId: (id: string) => void;
}

export default function HeroCarousel({
  setCurrentPage,
  setSelectedCourseId,
}: HeroCarouselProps) {
  const [slides, setSlides] = useState<CarouselSlide[]>(DEFAULT_SLIDES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<number>(1);

  useEffect(() => {
    fetch("/api/slides")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch slides");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setSlides(data);
        }
      })
      .catch((err) => {
        console.warn("Could not load slides from backend, using defaults:", err);
      });
  }, []);

  useEffect(() => {
    if (currentIndex >= slides.length) {
      setCurrentIndex(Math.max(0, slides.length - 1));
    }
  }, [slides, currentIndex]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const handlePrev = () => {
    if (slides.length <= 1) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (slides.length <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handleDotClick = (idx: number) => {
    if (idx === currentIndex) return;
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  const handleCtaClick = (page: Page) => {
    if (page === "services" || page === "courses") {
      const activeSlide = slides[currentIndex];
      const titleLower = (activeSlide?.title || "").toLowerCase();
      if (titleLower.includes("computer") || titleLower.includes("it")) {
        setSelectedCourseId("computer-it");
      } else if (titleLower.includes("sound") || titleLower.includes("audio")) {
        setSelectedCourseId("sound-systems");
      } else if (titleLower.includes("event")) {
        setSelectedCourseId("event-management");
      } else if (
        titleLower.includes("graphic") ||
        titleLower.includes("web") ||
        titleLower.includes("print") ||
        titleLower.includes("publish")
      ) {
        setSelectedCourseId("design-printing");
      } else {
        setSelectedCourseId("music-production");
      }
      setCurrentPage("services");
    } else {
      setCurrentPage(page);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  const activeSlide = slides[currentIndex];

  return (
    <section
      id="hero-carousel"
      className="relative w-full overflow-hidden bg-[#111722] min-h-[470px] md:h-[560px] lg:h-[610px] border-b border-white/10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* BACKGROUND ACCENT GLOWS */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#168BFF]/12 rounded-full blur-3xl -mr-20 -mt-20 z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7A1C2E]/18 rounded-full blur-3xl -ml-20 -mb-20 z-0 pointer-events-none" />

      {slides.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center p-12 text-center text-white/70">
          <AlertCircle size={48} className="text-[#39A1FF] mb-4" />
          <p className="text-lg">No slides loaded.</p>
        </div>
      ) : (
        <div className="relative h-full w-full">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            {activeSlide && (
              <motion.div
                key={activeSlide.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 220, damping: 28 },
                  opacity: { duration: 0.25 },
                }}
                className="grid grid-cols-1 md:grid-cols-2 h-full w-full"
              >
                {/* LEFT SPLIT PANEL: IMAGE */}
                <div className="relative h-[230px] md:h-full overflow-hidden bg-[#080B10] border-r-0 md:border-r border-white/10">
                  <div className="absolute inset-0 bg-[#080B10] flex items-center justify-center -z-10">
                    <RefreshCw className="text-[#39A1FF] animate-spin" size={24} />
                  </div>
                  <OptimizedImage
                    src={activeSlide.imageUrl}
                    alt={activeSlide.title}
                    priority={currentIndex === 0}
                    category={
                      activeSlide.title.toLowerCase().includes("computer")
                        ? "it"
                        : activeSlide.title.toLowerCase().includes("sound")
                        ? "audio"
                        : activeSlide.title.toLowerCase().includes("graphic") ||
                          activeSlide.title.toLowerCase().includes("print")
                        ? "design"
                        : activeSlide.title.toLowerCase().includes("live")
                        ? "video"
                        : "music"
                    }
                    className="filter brightness-[0.88] select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-[#111722]/30 to-[#111722]/95 pointer-events-none" />
                </div>

                {/* RIGHT SPLIT PANEL: TEXT CONTENT */}
                <div className="flex flex-col justify-center items-start text-left p-8 md:p-12 lg:p-16 bg-[#111722] relative z-10 md:min-h-full">
                  <div className="max-w-xl">
                    <span className="text-[#39A1FF] uppercase tracking-[0.32em] text-[10px] md:text-xs font-bold mb-3 block">
                      SPLINT MEDIA • We Connect. We Create. We Deliver.
                    </span>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.06] text-white mb-4 uppercase tracking-tighter">
                      {activeSlide.title}
                    </h2>

                    <div className="w-20 h-1 bg-gradient-to-r from-[#9E2A3B] via-[#168BFF] to-[#39A1FF] mb-6 rounded" />

                    <p className="text-xs sm:text-sm md:text-base text-[#E8EDF4]/85 mb-8 leading-relaxed border-l-2 border-[#168BFF] pl-4 font-light">
                      {activeSlide.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => handleCtaClick(activeSlide.ctaPage)}
                        className="bg-[#168BFF] text-white px-7 py-3.5 font-bold text-xs tracking-widest uppercase hover:bg-[#39A1FF] transition-all duration-300 shadow-lg text-center cursor-pointer"
                      >
                        {activeSlide.ctaText}
                      </button>
                      <button
                        onClick={() => handleCtaClick("products")}
                        className="bg-transparent border border-white/25 text-white px-6 py-3.5 font-bold text-xs tracking-widest uppercase hover:border-[#39A1FF] hover:text-[#39A1FF] transition-all duration-300 text-center cursor-pointer"
                      >
                        VIEW OUR PRODUCTS
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* MANUAL NAVIGATION CHEVRONS */}
      {slides.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-10 h-10 border border-white/20 hover:border-[#168BFF] hover:bg-[#080B10]/85 text-white hover:text-[#39A1FF] bg-[#080B10]/45 transition-all duration-200 cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-10 h-10 border border-white/20 hover:border-[#168BFF] hover:bg-[#080B10]/85 text-white hover:text-[#39A1FF] bg-[#080B10]/45 transition-all duration-200 cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* CAROUSEL BOTTOM DOTS */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 bg-[#080B10]/70 backdrop-blur-sm px-4 py-2 border border-white/10 rounded-none">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`h-2 transition-all duration-300 cursor-pointer ${
                idx === currentIndex
                  ? "w-8 bg-[#168BFF]"
                  : "w-2 bg-white/40 hover:bg-white/75"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
