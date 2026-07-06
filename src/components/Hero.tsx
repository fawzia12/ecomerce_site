import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const CARDS_DATA = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
    title: "Luxury Living Room",
    category: "Residential Design",
    loc: "Dhaka, BD",
    aspect: "aspect-[3/4]"
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800",
    title: "Culinary Space",
    category: "Kitchen & Dining",
    loc: "Banani, BD",
    aspect: "aspect-[4/3]"
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800",
    title: "Master Bedroom Suite",
    category: "Interior Craft",
    loc: "Gulshan, BD",
    aspect: "aspect-[4/3]"
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800",
    title: "Artistic Details",
    category: "Decor & Texture",
    loc: "Dhanmondi, BD",
    aspect: "aspect-[3/4]"
  }
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of the outer container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth scroll progress
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 20,
    mass: 0.6
  });

  // Track window size for responsiveness
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;

  const xMultiplier = isMobile ? 0.22 : isTablet ? 0.65 : 1.0;
  const yMultiplier = isMobile ? 0.3 : isTablet ? 0.75 : 1.0;
  const zMultiplier = isMobile ? 0.25 : isTablet ? 0.75 : 1.0;

  // Track mouse coordinates using MotionValues for performance and TS compatibility
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Smooth mouse movements
  const smoothMouseX = useSpring(mouseX, { stiffness: 80, damping: 25 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 80, damping: 25 });

  // Define top-level transformations for each card's mouse tilt
  const tilt1X = useTransform(smoothMouseY, [-0.5, 0.5], [10, -10]);
  const tilt1Y = useTransform(smoothMouseX, [-0.5, 0.5], [-10, 10]);

  const tilt2X = useTransform(smoothMouseY, [-0.5, 0.5], [8, -8]);
  const tilt2Y = useTransform(smoothMouseX, [-0.5, 0.5], [-12, 12]);

  const tilt3X = useTransform(smoothMouseY, [-0.5, 0.5], [12, -12]);
  const tilt3Y = useTransform(smoothMouseX, [-0.5, 0.5], [-8, 8]);

  const tilt4X = useTransform(smoothMouseY, [-0.5, 0.5], [9, -9]);
  const tilt4Y = useTransform(smoothMouseX, [-0.5, 0.5], [-10, 10]);

  // Background and Grid scroll transforms
  const bgOpacity = useTransform(smoothScroll, [0, 0.6], [0.6, 0.1]);
  const bgScale = useTransform(smoothScroll, [0, 1], [1.05, 1.15]);
  const gridY = useTransform(smoothScroll, [0, 1], [0, -100]);

  // Hero Text Animation based on scroll
  const textOpacity = useTransform(smoothScroll, [0, 0.45], [1, 0]);
  const textScale = useTransform(smoothScroll, [0, 0.5], [1, 1.06]);
  const textY = useTransform(smoothScroll, [0, 0.5], [0, -70]);

  // Card 1: Top-Left Card (Living Room) - Portrait
  const card1Z = useTransform(smoothScroll, [0, 0.85], [-350 * zMultiplier, 220 * zMultiplier]);
  const card1X = useTransform(smoothScroll, [0, 0.85], [-260 * xMultiplier, -440 * xMultiplier]);
  const card1Y = useTransform(smoothScroll, [0, 0.85], [-110 * yMultiplier, -170 * yMultiplier]);
  const card1RotateY = useTransform(smoothScroll, [0, 0.85], [14, 24]);
  const card1RotateX = useTransform(smoothScroll, [0, 0.85], [8, 14]);
  const card1Opacity = useTransform(smoothScroll, [0, 0.12, 0.65, 0.85], [0, isMobile ? 0.35 : 1, isMobile ? 0.35 : 1, 0]);

  // Card 2: Top-Right Card (Dining Space) - Landscape
  const card2Z = useTransform(smoothScroll, [0.05, 0.88], [-220 * zMultiplier, 280 * zMultiplier]);
  const card2X = useTransform(smoothScroll, [0.05, 0.88], [280 * xMultiplier, 450 * xMultiplier]);
  const card2Y = useTransform(smoothScroll, [0.05, 0.88], [-140 * yMultiplier, -190 * yMultiplier]);
  const card2RotateY = useTransform(smoothScroll, [0.05, 0.88], [-12, -22]);
  const card2RotateX = useTransform(smoothScroll, [0.05, 0.88], [10, 6]);
  const card2Opacity = useTransform(smoothScroll, [0.05, 0.16, 0.7, 0.88], [0, isMobile ? 0.35 : 1, isMobile ? 0.35 : 1, 0]);

  // Card 3: Bottom-Left Card (Bedroom Suite) - Landscape
  const card3Z = useTransform(smoothScroll, [0.1, 0.92], [-380 * zMultiplier, 120 * zMultiplier]);
  const card3X = useTransform(smoothScroll, [0.1, 0.92], [-240 * xMultiplier, -390 * xMultiplier]);
  const card3Y = useTransform(smoothScroll, [0.1, 0.92], [130 * yMultiplier, 210 * yMultiplier]);
  const card3RotateY = useTransform(smoothScroll, [0.1, 0.92], [18, 10]);
  const card3RotateX = useTransform(smoothScroll, [0.1, 0.92], [-10, -5]);
  const card3Opacity = useTransform(smoothScroll, [0.1, 0.22, 0.75, 0.92], [0, isMobile ? 0.35 : 1, isMobile ? 0.35 : 1, 0]);

  // Card 4: Bottom-Right Card (Artistic Details) - Portrait
  const card4Z = useTransform(smoothScroll, [0.15, 0.98], [-180 * zMultiplier, 380 * zMultiplier]);
  const card4X = useTransform(smoothScroll, [0.15, 0.98], [210 * xMultiplier, 330 * xMultiplier]);
  const card4Y = useTransform(smoothScroll, [0.15, 0.98], [110 * yMultiplier, 230 * yMultiplier]);
  const card4RotateY = useTransform(smoothScroll, [0.15, 0.98], [-14, -8]);
  const card4RotateX = useTransform(smoothScroll, [0.15, 0.98], [-6, -14]);
  const card4Opacity = useTransform(smoothScroll, [0.15, 0.28, 0.8, 0.98], [0, isMobile ? 0.35 : 1, isMobile ? 0.35 : 1, 0]);

  return (
    <section id="home" ref={containerRef} className="relative h-[200vh] w-full bg-stone-950">

      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

        {/* Background Image / Ambient Glow */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-stone-950/45 z-10"></div>
          <motion.img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Interior Background"
            className="w-full h-full object-cover scale-105"
            style={{
              opacity: bgOpacity,
              scale: bgScale
            }}
          />
        </div>

        {/* 3D Perspective Gold floor grid */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[38vh] opacity-15 pointer-events-none z-0"
          style={{
            backgroundImage: `linear-gradient(to right, #C5A059 1px, transparent 1px), linear-gradient(to top, #C5A059 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            perspective: '1000px',
            transform: 'rotateX(75deg) translateY(25%)',
            transformOrigin: 'bottom center',
            y: gridY
          }}
        />

        {/* Center Glow Radial Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,160,89,0.06),transparent_60%)] z-0 pointer-events-none" />

        {/* 3D Flying Gallery Layer */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10" style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}>

          {/* Card 1 */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              x: card1X,
              y: card1Y,
              z: card1Z,
              rotateX: card1RotateX,
              rotateY: card1RotateY,
              opacity: card1Opacity,
              transformStyle: 'preserve-3d'
            }}
          >
            <motion.div
              className="w-[180px] md:w-[260px] glass p-2.5 md:p-3 rounded-[3px] shadow-[0_30px_60px_rgba(0,0,0,0.8)] border border-white/[0.08]"
              style={{
                rotateX: tilt1X,
                rotateY: tilt1Y
              }}
            >
              <div className="overflow-hidden rounded-[2px] mb-2 aspect-[3/4]">
                <img src={CARDS_DATA[0].img} alt={CARDS_DATA[0].title} className="w-full h-full object-cover" />
              </div>
              <div className="flex justify-between items-end px-1">
                <div>
                  <p className="text-[10px] uppercase tracking-[1.5px] text-gold-500 font-medium">{CARDS_DATA[0].category}</p>
                  <h4 className="text-white text-xs font-serif font-light">{CARDS_DATA[0].title}</h4>
                </div>
                <span className="text-[9px] text-stone-500 uppercase tracking-wider font-light">{CARDS_DATA[0].loc}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              x: card2X,
              y: card2Y,
              z: card2Z,
              rotateX: card2RotateX,
              rotateY: card2RotateY,
              opacity: card2Opacity,
              transformStyle: 'preserve-3d'
            }}
          >
            <motion.div
              className="w-[200px] md:w-[300px] glass p-2.5 md:p-3 rounded-[3px] shadow-[0_30px_60px_rgba(0,0,0,0.8)] border border-white/[0.08]"
              style={{
                rotateX: tilt2X,
                rotateY: tilt2Y
              }}
            >
              <div className="overflow-hidden rounded-[2px] mb-2 aspect-[4/3]">
                <img src={CARDS_DATA[1].img} alt={CARDS_DATA[1].title} className="w-full h-full object-cover" />
              </div>
              <div className="flex justify-between items-end px-1">
                <div>
                  <p className="text-[10px] uppercase tracking-[1.5px] text-gold-500 font-medium">{CARDS_DATA[1].category}</p>
                  <h4 className="text-white text-xs font-serif font-light">{CARDS_DATA[1].title}</h4>
                </div>
                <span className="text-[9px] text-stone-500 uppercase tracking-wider font-light">{CARDS_DATA[1].loc}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              x: card3X,
              y: card3Y,
              z: card3Z,
              rotateX: card3RotateX,
              rotateY: card3RotateY,
              opacity: card3Opacity,
              transformStyle: 'preserve-3d'
            }}
          >
            <motion.div
              className="w-[200px] md:w-[300px] glass p-2.5 md:p-3 rounded-[3px] shadow-[0_30px_60px_rgba(0,0,0,0.8)] border border-white/[0.08]"
              style={{
                rotateX: tilt3X,
                rotateY: tilt3Y
              }}
            >
              <div className="overflow-hidden rounded-[2px] mb-2 aspect-[4/3]">
                <img src={CARDS_DATA[2].img} alt={CARDS_DATA[2].title} className="w-full h-full object-cover" />
              </div>
              <div className="flex justify-between items-end px-1">
                <div>
                  <p className="text-[10px] uppercase tracking-[1.5px] text-gold-500 font-medium">{CARDS_DATA[2].category}</p>
                  <h4 className="text-white text-xs font-serif font-light">{CARDS_DATA[2].title}</h4>
                </div>
                <span className="text-[9px] text-stone-500 uppercase tracking-wider font-light">{CARDS_DATA[2].loc}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              x: card4X,
              y: card4Y,
              z: card4Z,
              rotateX: card4RotateX,
              rotateY: card4RotateY,
              opacity: card4Opacity,
              transformStyle: 'preserve-3d'
            }}
          >
            <motion.div
              className="w-[170px] md:w-[240px] glass p-2.5 md:p-3 rounded-[3px] shadow-[0_30px_60px_rgba(0,0,0,0.8)] border border-white/[0.08]"
              style={{
                rotateX: tilt4X,
                rotateY: tilt4Y
              }}
            >
              <div className="overflow-hidden rounded-[2px] mb-2 aspect-[3/4]">
                <img src={CARDS_DATA[3].img} alt={CARDS_DATA[3].title} className="w-full h-full object-cover" />
              </div>
              <div className="flex justify-between items-end px-1">
                <div>
                  <p className="text-[10px] uppercase tracking-[1.5px] text-gold-500 font-medium">{CARDS_DATA[3].category}</p>
                  <h4 className="text-white text-xs font-serif font-light">{CARDS_DATA[3].title}</h4>
                </div>
                <span className="text-[9px] text-stone-500 uppercase tracking-wider font-light">{CARDS_DATA[3].loc}</span>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* Hero Text Content Layer */}
        <motion.div
          className="relative z-20 text-center px-6 max-w-5xl mx-auto mt-16 pointer-events-auto select-text"
          style={{
            opacity: textOpacity,
            scale: textScale,
            y: textY
          }}
        >
          <div>
            <span className="text-gold-500 font-medium tracking-[0.22em] uppercase text-xs md:text-sm mb-6 block flex items-center justify-center gap-4">
              <div className="w-10 h-[1px] bg-gold-500/60"></div>
              Award-Winning Interior Design
              <div className="w-10 h-[1px] bg-gold-500/60"></div>
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight italic font-normal tracking-wide">
              Elevate Your <br />
              <span className="text-gold-500 font-light not-italic tracking-normal bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 bg-clip-text text-transparent">Living Space</span>
            </h1>
          </div>

          <p className="text-base md:text-lg lg:text-xl text-stone-300 mb-10 max-w-2xl mx-auto font-light opacity-80 leading-relaxed">
            Premium interior design and construction services in Dhaka. We transform ordinary spaces into extraordinary experiences.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#portfolio"
              className="group flex items-center justify-center gap-2 bg-gold-500 text-black px-8 py-3.5 rounded-[2px] text-[0.75rem] font-bold uppercase tracking-[1px] hover:bg-gold-400 transition-colors w-full sm:w-auto"
            >
              Explore Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 bg-transparent text-white border border-white/20 px-8 py-3.5 rounded-[2px] text-[0.75rem] font-bold uppercase tracking-[1px] hover:bg-white/5 transition-all duration-300 w-full sm:w-auto backdrop-blur-sm"
            >
              Book Free Consultation
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator (Fades out when scrolling) */}
        <motion.div
          style={{ opacity: useTransform(smoothScroll, [0, 0.15], [1, 0]) }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none"
        >
          <span className="text-white/40 text-[10px] uppercase tracking-[0.25em]">Scroll Down</span>
          <div className="w-[1px] h-10 bg-white/20 relative overflow-hidden">
            <div className="w-full h-1/2 bg-gold-500 absolute top-0 left-0 animate-[scrollLine_2s_ease-in-out_infinite]" />
          </div>
        </motion.div>

      </div>

      <style>{`
        @keyframes scrollLine {
          0% { top: -50%; }
          100% { top: 100%; }
        }
      `}</style>
    </section>
  );
}
