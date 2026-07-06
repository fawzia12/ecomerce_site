import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { SERVICES } from '../data';

// Custom high-resolution visual cues for each service category
const SERVICE_IMAGES: Record<string, string> = {
  s1: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800", // Residential
  s2: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800", // Commercial
  s3: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800", // Furniture
  s4: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800", // Turnkey
};

export default function Services() {
  return (
    <section id="services" className="py-28 bg-stone-950 text-white relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-22">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 text-gold-500 font-bold tracking-[3px] uppercase text-xs mb-6"
          >
            <div className="w-10 h-[1px] bg-gold-500"></div>
            Our Expertise
            <div className="w-10 h-[1px] bg-gold-500"></div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[4rem] font-serif mb-6 leading-[1.1] italic font-normal text-white"
          >
            Bespoke Services for <br />
            <span className="not-italic text-gold-500 font-light bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Discerning Clients</span>
          </motion.h2>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const IconComponent = (Icons as any)[service.iconName] || Icons.Square;
            const bgImg = SERVICE_IMAGES[service.id];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 90, damping: 18, delay: index * 0.06 }}
                className="group relative overflow-hidden bg-stone-900/25 border border-white/[0.04] p-9 hover:border-gold-500/20 transition-all duration-500 flex flex-col items-start h-full rounded-[3px] backdrop-blur-sm"
              >
                {/* Hover-Revealed BG Image */}
                {bgImg && (
                  <>
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 scale-100 group-hover:scale-105 transition-all duration-700 pointer-events-none -z-10"
                      style={{ backgroundImage: `url(${bgImg})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-transparent opacity-0 group-hover:opacity-80 transition-all duration-500 pointer-events-none -z-10" />
                  </>
                )}

                {/* Giant Serif Outline Number */}
                <span 
                  className="absolute top-2.5 right-6 text-7xl font-serif font-black text-transparent select-none opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-500" 
                  style={{ WebkitTextStroke: '1px var(--color-stone-300)' }}
                >
                  0{index + 1}
                </span>

                {/* Icon Container */}
                <div className="w-12 h-12 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gold-500 mb-8 group-hover:scale-105 group-hover:bg-gold-500 group-hover:text-stone-950 group-hover:border-gold-500 transition-all duration-500 shrink-0">
                  <IconComponent size={20} strokeWidth={1.5} />
                </div>
                
                {/* Heading */}
                <h3 className="text-xl font-serif text-white mb-4 group-hover:text-gold-400 transition-colors duration-300">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-stone-400 font-light text-sm leading-[1.6] mb-8 flex-grow">
                  {service.description}
                </p>
                
                {/* Read More dynamic text button */}
                <div className="flex items-center gap-2 text-gold-500 text-xs uppercase tracking-[2px] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
                  Read More
                  <Icons.ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gold-900/[0.02] blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
