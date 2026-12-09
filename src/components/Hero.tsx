import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const AvatarModel = lazy(() =>
  import("./AvatarModel").then((module) => ({ default: module.AvatarModel })),
);

type HeadlineVariant = {
  text: string;
  fontFamily: string;
  fontWeight: number;
  fontSize: string;
  letterSpacing: string;
  /** Seconds between letters in the rise. Not used by `whole` faces. */
  stagger?: number;
  upper?: boolean;
  italic?: boolean;
  space?: string;
  // Joined scripts must stay one run of text: split into per-letter boxes the
  // glyphs lose their connecting strokes and pile up on each other.
  whole?: boolean;
};

// One ink for every face: white at the top, melting into the hero background
// at the baseline. No colour, so the type does all the work.
const INK =
  "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 62%, #D8D2CB 84%, #6E6A66 95%, #090B11 100%)";

// Each glyph carries its own gradient: a transformed child cannot be clipped by
// the parent's background-clip:text.
const GLYPH_STYLE: CSSProperties = {
  background: INK,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const CYCLE_MS = 3600;

// The name and the wordmark take turns across display faces, editorial serifs
// and two calligraphic scripts, so the landing line never sits still.
const HEADLINES: HeadlineVariant[] = [
  {
    text: "ANISH UDASI",
    fontFamily: '"Bricolage Grotesque", var(--font-display)',
    fontWeight: 800,
    fontSize: "clamp(2.1rem, 9.2vw, 8.5rem)",
    letterSpacing: "-0.035em",
    stagger: 0.022,
    upper: true,
  },
  {
    text: "PORTFOLIO",
    fontFamily: '"Anton", var(--font-display)',
    fontWeight: 400,
    fontSize: "clamp(2.2rem, 9.8vw, 9rem)",
    letterSpacing: "0.005em",
    stagger: 0.025,
    upper: true,
  },
  {
    text: "Anish Udasi",
    fontFamily: '"Cormorant Garamond", "Times New Roman", serif',
    fontWeight: 600,
    fontSize: "clamp(2.5rem, 11vw, 10rem)",
    letterSpacing: "0em",
    stagger: 0.02,
    italic: true,
    space: "0.3em",
  },
  {
    text: "PORTFOLIO",
    fontFamily: '"Bebas Neue", var(--font-display)',
    fontWeight: 400,
    fontSize: "clamp(2.6rem, 11.4vw, 10.4rem)",
    letterSpacing: "0.05em",
    stagger: 0.028,
    upper: true,
  },
  {
    text: "ANISH UDASI",
    fontFamily: '"Archivo Black", var(--font-display)',
    fontWeight: 400,
    fontSize: "clamp(1.9rem, 8.4vw, 7.7rem)",
    letterSpacing: "-0.04em",
    stagger: 0.02,
    upper: true,
  },
  {
    text: "PORTFOLIO",
    fontFamily: '"Playfair Display", "Times New Roman", serif',
    fontWeight: 900,
    fontSize: "clamp(2.1rem, 8.8vw, 8rem)",
    letterSpacing: "-0.015em",
    stagger: 0.024,
    upper: true,
  },
  {
    text: "ANISH UDASI",
    fontFamily: '"Space Grotesk", var(--font-display)',
    fontWeight: 700,
    fontSize: "clamp(2rem, 9vw, 8.3rem)",
    letterSpacing: "-0.045em",
    stagger: 0.022,
    upper: true,
  },
  {
    text: "PORTFOLIO",
    fontFamily: '"Cinzel", "Times New Roman", serif',
    fontWeight: 700,
    fontSize: "clamp(1.75rem, 7.4vw, 6.8rem)",
    letterSpacing: "0.04em",
    stagger: 0.02,
    upper: true,
  },
  {
    text: "ANISH UDASI",
    fontFamily: '"Bodoni Moda", "Times New Roman", serif',
    fontWeight: 700,
    fontSize: "clamp(1.8rem, 7.8vw, 7.2rem)",
    letterSpacing: "-0.015em",
    stagger: 0.022,
    upper: true,
  },
  {
    text: "Portfolio",
    fontFamily: '"DM Serif Display", "Times New Roman", serif',
    fontWeight: 400,
    fontSize: "clamp(2.4rem, 10.4vw, 9.5rem)",
    letterSpacing: "0em",
    stagger: 0.024,
    italic: true,
    space: "0.3em",
  },
  {
    text: "Anish Udasi",
    fontFamily: '"Parisienne", cursive',
    fontWeight: 400,
    fontSize: "clamp(2.5rem, 10.6vw, 9.6rem)",
    letterSpacing: "0.005em",
    whole: true,
  },
  {
    text: "Portfolio",
    fontFamily: '"Great Vibes", cursive',
    fontWeight: 400,
    fontSize: "clamp(2.6rem, 11.4vw, 10.4rem)",
    letterSpacing: "0.005em",
    whole: true,
  },
];

export function Hero() {
  // Intro choreography stages:
  // 0: Deep space starfield
  // 1: Center anchor dot pulses
  // 2: Letters tumble into "ANISH UDASI"
  // 3: Kinetic morph into "PORTFOLIO"
  // 4: Full UI navigation revealed
  const [stage, setStage] = useState<number>(0);
  const [headlineIndex, setHeadlineIndex] = useState<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const visibleStage = reduceMotion ? 4 : stage;

  const headline = HEADLINES[headlineIndex];

  useEffect(() => {
    if (reduceMotion) return;

    // Stage 1: Anchor dot appears (T = 0.5s)
    const t1 = setTimeout(() => {
      setStage(1);
    }, 500);

    // Stage 2: Tumbles into the name (T = 1.4s)
    const t2 = setTimeout(() => {
      setHeadlineIndex(0);
      setStage(2);
    }, 1400);

    // Stage 3: Morph to "PORTFOLIO" (T = 2.8s)
    const t3 = setTimeout(() => {
      setHeadlineIndex(1);
      setStage(3);
    }, 2800);

    // Stage 4: UI navigation fades in (T = 3.8s)
    const t4 = setTimeout(() => {
      setStage(4);
    }, 3800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [reduceMotion]);

  // Keep the line changing while the visitor stays on the landing page.
  // It holds still when the hero is off screen, in a hidden tab, or when the
  // visitor asks the system for less motion.
  useEffect(() => {
    if (stage < 4) return;

    if (reduceMotion) return;

    let heroInView = true;
    const observer = new IntersectionObserver(
      (entries) => {
        heroInView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.3 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible" || !heroInView) return;
      setHeadlineIndex((index) => (index + 1) % HEADLINES.length);
    }, CYCLE_MS);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [stage, reduceMotion]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-burst-theme="dark"
      className="relative w-full min-h-screen bg-[#07090E] text-white overflow-hidden flex flex-col justify-between select-none max-w-full"
    >
      {/* 1. Deep Celestial Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(35, 30, 25, 0.45) 0%, rgba(7, 9, 14, 0.98) 78%)",
        }}
      />

      {/* 2. 3D WebGL Galaxy & Celestial Starfield Simulation */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden max-w-full">
        <Suspense fallback={null}>
          <AvatarModel particleCount={12000} />
        </Suspense>
      </div>

      {/* 3. Top Floating Navbar (Revealed at Stage 4) */}
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: -25 }}
        animate={{ opacity: visibleStage >= 4 ? 1 : 0, y: visibleStage >= 4 ? 0 : -25 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-10 pt-6 sm:pt-8 flex items-center justify-between pointer-events-auto"
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-stone-600/80 shadow-md shrink-0 bg-stone-900">
            <img
              src="/assets/profile.jpg"
              alt="Anish Udasi"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <span className="block font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.08em] text-stone-100">
              ANISH UDASI
            </span>
            <span className="text-[10px] font-mono text-stone-400 tracking-wider">
              VESIT • Mumbai
            </span>
          </div>
        </div>

        <nav
          className="hidden md:flex items-center gap-7 font-mono text-xs tracking-[0.22em] text-stone-400"
          aria-label="Main navigation"
        >
          {["ABOUT", "SKILLS", "PROJECTS", "EDUCATION", "CONTACT"].map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(link.toLowerCase())}
              className="hover:text-stone-100 transition-colors duration-200 cursor-pointer uppercase py-1"
            >
              {link}
            </button>
          ))}
        </nav>
      </motion.header>

      {/* 4. Center Hero Display (Kinetic Typography & Staged Reveal) */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 pointer-events-none max-w-full">
        {/* One stable heading, read once. The changing line below is only art, so
            it is hidden from screen readers and never announced. */}
        <h1 className="sr-only">Anish Udasi, Software Engineer and Systems Builder</h1>

        {/* Stage 1: Anchor Dot & Pulse */}
        {visibleStage === 1 && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.5, 1], opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-4 h-4 bg-white rounded-full shadow-[0_0_30px_#ffffff,0_0_60px_rgba(251,191,36,0.8)]"
          />
        )}

        {/* Stage 2 onwards: one ink, twelve faces. The box keeps a fixed height
            and the outgoing line stays mounted while it fades, so the swap is a
            quiet dissolve instead of a flash of empty space. It is taller than
            every line so ascenders and descenders are never cut. */}
        <div className="relative w-full flex items-center justify-center h-[clamp(4.5rem,18vw,16rem)]">
          <AnimatePresence mode="wait">
            {visibleStage >= 2 && (
              <motion.div
                key={headlineIndex}
                initial={reduceMotion ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-0 flex items-center justify-center px-4 sm:px-8"
              >
                <div
                  aria-hidden="true"
                  style={{
                    fontFamily: headline.fontFamily,
                    fontWeight: headline.fontWeight,
                    fontSize: headline.fontSize,
                    letterSpacing: headline.letterSpacing,
                    fontStyle: headline.italic ? "italic" : "normal",
                    textTransform: headline.upper ? "uppercase" : "none",
                    lineHeight: headline.whole ? 1.15 : 1,
                    filter: "drop-shadow(0 22px 38px rgba(0,0,0,0.85))",
                  }}
                  className="select-none max-w-full break-words text-center leading-none"
                >
                  {/* Joined scripts are drawn as one run, so the font can keep its
                      connecting strokes. Display faces keep the per-letter rise. */}
                  {headline.whole ? (
                    <motion.span
                      key={`whole-${headlineIndex}`}
                      initial={reduceMotion ? false : { opacity: 0, y: 20, filter: "blur(10px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block"
                      style={GLYPH_STYLE}
                    >
                      {headline.text}
                    </motion.span>
                  ) : (
                    headline.text.split("").map((char, index) =>
                      char === " " ? (
                        <span
                          key={`space-${headlineIndex}-${index}`}
                          className="inline-block"
                          style={{ width: headline.space ?? "0.26em" }}
                        />
                      ) : (
                        <motion.span
                          key={`${headlineIndex}-${index}`}
                          initial={reduceMotion ? false : { opacity: 0, y: 22, filter: "blur(10px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          transition={{
                            delay: index * (headline.stagger ?? 0.022),
                            duration: 0.7,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="inline-block"
                          style={GLYPH_STYLE}
                        >
                          {char}
                        </motion.span>
                      ),
                    )
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Stage 4: Subtitle & Editorial Actions */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: visibleStage >= 4 ? 1 : 0, y: visibleStage >= 4 ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="w-full max-w-5xl mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 px-4 pointer-events-auto"
        >
          {/* Role with italic contrast */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-base sm:text-2xl text-stone-200 text-center sm:text-left">
            <span className="font-sans font-semibold tracking-tight">Software Engineer</span>
            <span
              className="italic font-normal text-amber-200/90"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              &amp; Systems Builder
            </span>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => scrollToSection("projects")}
              className="group flex items-center gap-2 bg-stone-900/90 hover:bg-stone-800 border border-stone-700/80 hover:border-amber-600/60 px-5 py-2.5 rounded-full transition-all duration-300 backdrop-blur-md shadow-lg cursor-pointer"
            >
              <span className="font-mono text-xs tracking-wider uppercase text-stone-200 font-medium">
                Selected Works
              </span>
              <span className="text-xs text-amber-400 group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="flex items-center gap-2 bg-stone-100/10 hover:bg-stone-100/20 border border-stone-200/20 hover:border-stone-200/40 px-5 py-2.5 rounded-full transition-all duration-300 backdrop-blur-md shadow-lg cursor-pointer"
            >
              <span className="font-mono text-xs tracking-wider uppercase text-white font-medium">
                Contact
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* 5. Bottom Navigation Prompt */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: visibleStage >= 4 ? 1 : 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="relative z-20 pb-8 flex flex-col items-center justify-center pointer-events-auto"
      >
        <button
          onClick={() => scrollToSection("about")}
          className="group flex flex-col items-center gap-1.5 text-stone-400 hover:text-stone-200 transition-colors duration-200 cursor-pointer"
        >
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-stone-400 group-hover:text-amber-200/90">
            Scroll to explore
          </span>
          <motion.svg
            animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-4 h-4 text-stone-400 group-hover:text-amber-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </motion.svg>
        </button>
      </motion.div>
    </section>
  );
}
