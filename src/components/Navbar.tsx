import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Dynamic Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gold-500 origin-[0%] z-[60] shadow-[0_0_8px_rgba(212,195,163,0.5)]"
        style={{ scaleX }}
      />
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${isScrolled ? 'h-20 bg-stone-950/90 backdrop-blur-xl border-white/5' : 'h-24 bg-transparent border-transparent'
          }`}
      >
        <div className="w-full max-w-[1440px] h-full mx-auto px-6 md:px-14 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 z-50">
            <div className="w-8 h-8 bg-gold-500 rounded-[2px] flex items-center justify-center font-bold text-black text-sm">S</div>
            <span className="text-lg md:text-xl font-bold tracking-[2px] uppercase text-white">Saif Interior</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-semibold tracking-[1px] uppercase transition-colors text-white/80 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+8801911962010"
              className="flex items-center gap-2 bg-gold-500 text-black px-6 py-2.5 rounded-[2px] text-[0.75rem] font-bold uppercase tracking-[1px] hover:bg-gold-400 transition-colors"
            >
              <span>Book Consultation</span>
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden z-50 p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-0 left-0 w-full h-screen bg-stone-950 flex flex-col items-center justify-center gap-8 z-40"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-serif text-white hover:text-gold-500 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="mt-4 flex items-center gap-2 bg-gold-500 text-black px-8 py-3 rounded-[2px] text-lg font-bold uppercase tracking-[1px]"
                >
                  <Phone size={20} />
                  <span>Call Us Now</span>
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
