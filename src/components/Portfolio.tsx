import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { PORTFOLIO } from '../data';

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Hospitality'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const portfolioRef = useRef<HTMLDivElement>(null);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isLargeScreen = windowWidth >= 1024;

  const filteredProjects = activeCategory === 'All'
    ? PORTFOLIO
    : PORTFOLIO.filter(p => p.category === activeCategory);

  // Scroll tracking for the horizontal gallery on desktop
  const { scrollYProgress } = useScroll({
    target: portfolioRef,
    offset: ["start start", "end end"]
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 20,
    mass: 0.6
  });

  // Calculate translation percentage dynamically based on number of items to avoid trailing empty spaces
  const totalItems = filteredProjects.length;
  // If total items can fit on the screen without scrolling (e.g. <= 2 on desktop), translate is 0%.
  // Otherwise, translate by the ratio of items that exceed the screen view bounds.
  const maxTranslate = totalItems <= 2 ? 0 : -((totalItems - 2.1) * (100 / totalItems));

  const translateX = useTransform(smoothScroll, [0, 0.85], ["0%", `${maxTranslate}%`]);

  // Bottom scrollbar tracker progress
  const progressBarWidth = useTransform(smoothScroll, [0, 0.85], ["10%", "100%"]);

  return (
    <section
      id="portfolio"
      ref={portfolioRef}
      className={`relative bg-stone-950 ${isLargeScreen ? 'h-[200vh]' : 'py-24'}`}
    >
      {isLargeScreen ? (
        /* ================= DESKTOP STICKY HORIZONTAL PORTFOLIO ================= */
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden py-16 px-16 lg:px-24">

          {/* Header & Filter Controls */}
          <div className="flex items-end justify-between mb-12 shrink-0 z-20">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-[1px] bg-gold-500"></div>
                <span className="text-gold-500 font-bold tracking-[3px] uppercase text-xs">
                  Featured Projects
                </span>
              </div>
              <h2 className="text-4xl lg:text-[3.8rem] font-serif text-white leading-[1.1] italic font-normal">
                Our Latest <span className="not-italic text-gold-500 font-light bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Masterpieces</span>
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-4 border-b border-white/5 pb-2">
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] transition-all duration-300 relative ${activeCategory === category ? 'text-gold-500' : 'text-stone-500 hover:text-stone-300'
                    }`}
                >
                  {category}
                  {activeCategory === category && (
                    <motion.div
                      layoutId="activeCategoryUnderline"
                      className="absolute bottom-[-9px] left-0 right-0 h-[2px] bg-gold-500"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Sliding Gallery Content Wrapper */}
          <div className="flex-grow flex items-center relative pl-10 overflow-hidden">
            <motion.div
              className="flex gap-8 items-center"
              style={{ x: translateX }}
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 85, damping: 18, delay: index * 0.05 }}
                    className="w-[450px] lg:w-[480px] h-[340px] flex-shrink-0 relative overflow-hidden rounded-[3px] bg-stone-900 border border-white/[0.04] cursor-pointer group shadow-[0_20px_45px_rgba(0,0,0,0.6)] hover:border-gold-500/20 transition-all duration-500"
                  >
                    {/* Background image zoom effect */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500 flex flex-col justify-end p-8" />

                    {/* Text Details overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-8 z-10 pointer-events-none">
                      <span className="text-gold-500 text-[10px] tracking-[2.5px] uppercase font-bold mb-2 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                        {project.category}
                      </span>
                      <h3 className="text-white font-serif text-2xl translate-y-3 group-hover:translate-y-0 transition-transform duration-500 delay-[40ms]">
                        {project.title}
                      </h3>
                      <div className="w-6 h-[1px] bg-gold-500 mt-4 group-hover:w-16 transition-all duration-500" />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Bottom Custom Scrollbar Indicator */}
          <div className="w-full max-w-sm mt-12 relative shrink-0 z-20">
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gold-500 shadow-[0_0_8px_rgba(212,195,163,0.5)]"
                style={{ width: progressBarWidth }}
              />
            </div>
            <div className="flex justify-between items-center mt-3 text-[10px] text-stone-500 uppercase tracking-widest font-light">
              <span>Drag / Scroll</span>
              <span>Project View</span>
            </div>
          </div>

        </div>
      ) : (
        /* ================= MOBILE / TABLET TOUCH SLIDE PORTFOLIO ================= */
        <div className="px-6">

          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[1px] bg-gold-500"></div>
              <span className="text-gold-500 font-bold tracking-[3px] uppercase text-xs">
                Featured Projects
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-6 leading-tight italic font-normal">
              Our Latest <span className="not-italic text-gold-500 font-light">Masterpieces</span>
            </h2>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-white/5 pb-2">
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] transition-all duration-300 ${activeCategory === category ? 'text-gold-500 border-b border-gold-500' : 'text-stone-500'
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Touch Swiper Track */}
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-6 pt-2">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="w-[290px] h-[220px] flex-shrink-0 snap-center relative overflow-hidden rounded-[3px] bg-stone-900 border border-white/[0.04]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent flex flex-col justify-end p-6">
                  <span className="text-gold-500 text-[9px] tracking-[2px] uppercase font-bold mb-1">
                    {project.category}
                  </span>
                  <h3 className="text-white font-serif text-lg leading-snug">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="#contact"
              className="inline-block w-full text-center border border-white/20 text-white px-8 py-3 rounded-[2px] text-[0.75rem] font-bold uppercase tracking-[1px]"
            >
              Discuss Your Project
            </a>
          </div>

        </div>
      )}
    </section>
  );
}
