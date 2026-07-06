import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ShieldCheck, Clock, Award } from 'lucide-react';

const STATS = [
  { label: 'Completed Projects', value: '150+' },
  { label: 'Years Experience', value: '12+' },
  { label: 'Happy Clients', value: '100%' },
];

export default function About() {
  const aboutRef = useRef<HTMLDivElement>(null);

  // Scroll tracking for the About section to power the image parallax
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  });

  // Calculate smooth parallax offset for the secondary overlapping image
  const yParallax = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const smoothParallax = useSpring(yParallax, { stiffness: 50, damping: 20 });

  return (
    <section id="about" ref={aboutRef} className="py-28 bg-stone-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Content Side (Left Column) - Occupies 7 cols on lg */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 85, damping: 20, mass: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-gold-500"></div>
              <span className="text-gold-500 font-bold tracking-[3px] uppercase text-xs">
                About Saif Interior
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8 leading-[1.1] italic font-normal">
              Crafting Timeless <br />
              <span className="not-italic text-gold-500 font-light bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Masterpieces.</span>
            </h2>
            
            <p className="text-stone-300 text-[1.05rem] mb-10 font-light leading-[1.6] max-w-2xl">
              Based in the heart of Dhaka, Saif Interior has been redefining luxury living and commercial spaces. We believe that a well-designed space has the power to inspire, comfort, and elevate the human experience.
            </p>

            {/* Core Values Rows */}
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-[2px] bg-white/5 border border-white/10 flex items-center justify-center text-gold-500 shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-white text-lg">Premium Quality</h4>
                  <p className="text-stone-400 text-sm mt-1 font-light leading-relaxed">Uncompromising standards in materials and execution.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-[2px] bg-white/5 border border-white/10 flex items-center justify-center text-gold-500 shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-white text-lg">On-Time Delivery</h4>
                  <p className="text-stone-400 text-sm mt-1 font-light leading-relaxed">Strict timeline adherence with milestone tracking.</p>
                </div>
              </div>
            </div>

            {/* Stats Block */}
            <div className="border-t border-white/5 pt-10 flex flex-wrap gap-10">
              {STATS.map((stat, idx) => (
                <div key={idx} className="border-l border-gold-500 pl-6">
                  <div className="text-3xl font-semibold text-white mb-1 font-sans">{stat.value}</div>
                  <div className="text-[0.7rem] font-bold text-white/50 uppercase tracking-[1px]">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Asymmetric Parallax Collage Side (Right Column) - Occupies 5 cols on lg */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 85, damping: 20, mass: 0.8, delay: 0.1 }}
            className="lg:col-span-5 relative mt-10 lg:mt-0 px-6 sm:px-12 lg:px-0"
          >
            {/* Collage Outer Wrapper */}
            <div className="relative w-full max-w-[420px] mx-auto aspect-[4/5]">
              
              {/* Decorative block backing */}
              <div className="absolute -top-6 -left-6 w-2/3 h-2/3 bg-gold-500/5 rounded-[2px] border border-white/5 -z-10" />
              
              {/* Primary Background Image */}
              <div className="relative w-[85%] ml-auto aspect-[4/5] rounded-[3px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1000"
                  alt="Saif Interior Premium Living"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Parallax Overlapping Detail Image */}
              <motion.div
                className="absolute bottom-[-20px] left-0 w-[48%] aspect-square rounded-[3px] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.7)] border-[4px] border-stone-950 z-20"
                style={{ y: smoothParallax }}
              >
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=600"
                  alt="Interior Detail Close-up"
                  className="w-full h-full object-cover scale-105"
                />
              </motion.div>
              
              {/* Floating Google rating badge */}
              <div className="absolute top-[20px] left-[-15px] sm:left-[-30px] lg:left-[-40px] glass-dark rounded-[3px] p-5 shadow-[0_15px_30px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col items-center justify-center z-30">
                <span className="text-2xl font-bold text-white flex items-center gap-1 font-sans">
                  5.0 
                  <span className="text-gold-500 text-xs">★★★★★</span>
                </span>
                <span className="text-[0.65rem] font-bold text-white/50 uppercase tracking-[1.5px] mt-1.5">Google Rating</span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
