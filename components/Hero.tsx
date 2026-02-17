
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { HERO_DATA, IMAGES } from "@/constants";

export default function Hero() {
  const { smallText, description, cta, stats } = HERO_DATA;
  const containerRef = useRef<HTMLDivElement>(null);

  // Device Detection with SSR safety
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  // Scroll Setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Premium Spring Physics - Optimized per device
  const springConfig = isMobile
    ? { stiffness: 200, damping: 30, mass: 0.5 } // Snappier on mobile
    : isTablet
      ? { stiffness: 120, damping: 25, mass: 0.8 } // Balanced for tablets
      : { stiffness: 80, damping: 20, mass: 1 };   // Smooth on desktop

  const smoothProgress = useSpring(scrollYProgress, springConfig);

  // === TIMELINE BREAKPOINTS (Optimized for shorter scroll on mobile) ===

  // Text Exit Points
  const textFadeEnd = isMobile ? 0.12 : 0.18;
  const textScaleEnd = isMobile ? 0.15 : 0.22;
  const textMoveEnd = isMobile ? 0.18 : 0.25;

  // Image Growth Points
  const imageGrowEnd = isMobile ? 0.85 : 0.75;
  const borderFadeEnd = isMobile ? 0.35 : 0.45;

  // === TEXT LAYER ANIMATIONS ===
  const textOpacity = useTransform(
    smoothProgress,
    [0, textFadeEnd],
    [1, 0]
  );

  const textScale = useTransform(
    smoothProgress,
    [0, textScaleEnd],
    [1, 0.85]
  );

  // Directional Movement (Responsive distances)
  const moveDist = isMobile ? 60 : isTablet ? 100 : 150;

  const moveLeft = useTransform(
    smoothProgress,
    [0, textMoveEnd],
    [0, -moveDist]
  );

  const moveRight = useTransform(
    smoothProgress,
    [0, textMoveEnd],
    [0, moveDist]
  );

  const moveUp = useTransform(
    smoothProgress,
    [0, textMoveEnd],
    [0, -moveDist * 0.8]
  );

  const moveDown = useTransform(
    smoothProgress,
    [0, textMoveEnd],
    [0, moveDist * 0.8]
  );

  // === IMAGE WINDOW ANIMATIONS ===

  // Width progression (device-specific starting points)
  const width = useTransform(
    smoothProgress,
    [0, imageGrowEnd],
    isMobile ? ["75vw", "100vw"] : isTablet ? ["55vw", "100vw"] : ["48vw", "100vw"]
  );

  // Height progression
  const height = useTransform(
    smoothProgress,
    [0, imageGrowEnd],
    isMobile ? ["50vh", "100vh"] : isTablet ? ["60vh", "100vh"] : ["65vh", "100vh"]
  );

  // Border radius fade
  const borderRadius = useTransform(
    smoothProgress,
    [0, borderFadeEnd],
    ["8px", "0px"]
  );

  // Image scale (subtle zoom-out effect)
  const imgScale = useTransform(
    smoothProgress,
    [0, imageGrowEnd],
    [1.15, 1]
  );

  // Shadow intensity during growth
  const shadowOpacity = useTransform(
    smoothProgress,
    [0, 0.3, imageGrowEnd],
    [0.4, 0.6, 0]
  );

  // === SCROLL HEIGHT (Optimized per device) ===
  const scrollHeight = isMobile ? "140vh" : isTablet ? "180vh" : "250vh";

  // Style for text stroke
  const strokeStyle = {
    WebkitTextStroke: "1px #1B2E28", // earth-green
    color: "transparent"
  };

  return (
    <>
      <div
        ref={containerRef}
        className="relative w-full"
        style={{ height: scrollHeight }}
      >
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-sand flex flex-col items-center justify-center">

          {/* Subtle Grid Background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.05]"
            style={{
              backgroundImage: 'linear-gradient(#1B2E28 1px, transparent 1px), linear-gradient(90deg, #1B2E28 1px, transparent 1px)',
              backgroundSize: '100px 100px'
            }}
          />

          {/* === TEXT LAYER === */}
          <motion.div
            className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center"
            style={{
              opacity: textOpacity,
              scale: textScale
            }}
          >
            <div className="relative w-full h-full max-w-7xl px-6 md:px-12 lg:px-16 flex flex-col justify-between">

              {/* Top Section */}
              <div className="flex flex-col md:flex-row justify-between items-start pt-20 md:pt-28 lg:pt-32 gap-6 md:gap-8">

                {/* Left: Main Headline */}
                <motion.div
                  style={{ x: moveLeft, y: moveUp }}
                  className="flex flex-col gap-3"
                >
                  <span className="text-clay font-display text-[10px] md:text-xs tracking-[0.4em] uppercase font-bold">
                    {smallText}
                  </span>
                  <h1 className="text-[12vw] md:text-[6vw] leading-[0.9] font-display font-bold text-earth-green italic uppercase tracking-tighter">
                    HEALTHCARE <br />
                    <span style={strokeStyle}>WITH</span>
                  </h1>
                </motion.div>

                {/* Right: Description */}
                <motion.div
                  style={{ x: moveRight, y: moveUp }}
                  className="max-w-[200px] text-left md:text-right mt-4 md:mt-0"
                >
                  <p className="text-[10px] md:text-xs text-earth-green/60 font-body leading-relaxed">
                    {description}
                  </p>
                </motion.div>
              </div>

              {/* Bottom Section */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-20 md:pb-28 lg:pb-32 gap-6 md:gap-8">

                {/* Left: Badge (Hidden on mobile) */}
                <motion.div
                  style={{ x: moveLeft, y: moveDown }}
                  className="hidden md:flex items-center gap-4"
                >
                  <div className="h-[2px] w-16 bg-clay" />
                  <span className="font-display text-xs text-earth-green/80 uppercase tracking-wide font-semibold">
                    Proven Strategy
                  </span>
                </motion.div>

                {/* Right: Second Headline */}
                <motion.div
                  style={{ x: moveRight, y: moveDown }}
                  className="self-end"
                >
                  <h2 className="text-[12vw] md:text-[6vw] leading-[0.9] font-display font-bold uppercase italic tracking-tighter">
                    <span className="text-moss">INTEGRITY.</span>
                  </h2>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* === IMAGE WINDOW === */}
          <motion.div
            style={{
              width,
              height,
              borderRadius,
            }}
            className="relative z-20 overflow-hidden bg-white"
          >
            {/* Dynamic Shadow */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                boxShadow: useTransform(
                  shadowOpacity,
                  (o) => `0 25px 100px rgba(0, 0, 0, ${o})`
                )
              }}
            />

            {/* Hero Image */}
            <motion.img
              style={{ scale: imgScale }}
              src={IMAGES.HERO}
              alt="Hero Background"
              className="w-full h-full object-cover"
              loading="eager"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/30 opacity-50" />

            {/* CTA Button */}
            <motion.div
              style={{ opacity: textOpacity }}
              className="absolute inset-0 flex items-center justify-center z-30"
            >
              <button className="group relative flex items-center gap-3 px-8 py-4 bg-earth-green/95 backdrop-blur-sm text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-earth-green hover:scale-105 shadow-xl hover:shadow-2xl">
                <span className="relative z-10 text-sm font-bold tracking-widest uppercase font-display">
                  {cta}
                </span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-moss opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* === STATS BAR === */}
      <section className="relative z-40 bg-sand border-b border-earth-green/10 shadow-[0_-20px_80px_-20px_rgba(0,0,0,0.3)]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-earth-green/10 border-y border-earth-green/10">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-sand p-6 md:p-12 flex flex-col items-start hover:bg-clay/5 transition-colors duration-300"
              >
                <div className="text-3xl md:text-4xl lg:text-6xl font-display font-bold text-earth-green mb-2 tracking-tighter">
                  {stat.value}
                </div>
                <div className="text-[8px] md:text-[10px] text-earth-green/60 font-bold uppercase tracking-[0.2em] font-display">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

