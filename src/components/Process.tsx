import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data';
import { Send, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Process() {
  // Lead Form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleMiniSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setName('');
      setPhone('');
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1200);
  };

  return (
    <section id="process" className="py-28 bg-stone-950 text-white border-t border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Header Side (Left Column) - Occupies 5 cols on lg */}
          <div className="lg:col-span-5 flex flex-col justify-start lg:sticky lg:top-28 h-fit">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-gold-500"></div>
              <span className="text-gold-500 font-bold tracking-[3px] uppercase text-xs">
                How We Work
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6 leading-[1.1] italic font-normal">
              Our Seamless <br />
              <span className="not-italic text-gold-500 font-light bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">Process</span>
            </h2>

            <p className="text-stone-400 text-base font-light leading-[1.7] max-w-md mb-8">
              A structured, transparent approach to bringing your dream space to life, from the first consultation sketch to the final styling reveal.
            </p>

            <div className="hidden lg:flex items-center gap-2 text-stone-500 text-xs uppercase tracking-widest font-light pointer-events-none">
              Step-by-Step Excellence
              <ArrowRight size={12} className="text-gold-500" />
            </div>
          </div>

          {/* Timeline Side (Right Column) - Occupies 7 cols on lg */}
          <div className="lg:col-span-7 relative pl-6 md:pl-10">

            {/* Vertical timeline line */}
            <div className="absolute left-[13px] md:left-[19px] top-6 bottom-6 w-[1px] bg-white/10" />

            {/* Steps list */}
            <div className="space-y-12">
              {PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: "spring", stiffness: 95, damping: 18, delay: idx * 0.05 }}
                  className="relative pl-10 md:pl-14 group"
                >
                  {/* Step index dot */}
                  <div className="absolute left-[-24px] md:left-[-34px] top-1 w-8 h-8 md:w-10 md:h-10 rounded-full bg-stone-950 border border-white/10 flex items-center justify-center text-xs md:text-sm font-serif text-gold-500 group-hover:border-gold-500/50 group-hover:bg-stone-900 transition-all duration-300 z-10 shadow-lg">
                    {step.stepNumber}
                  </div>

                  <div className="bg-stone-900/25 border border-white/[0.03] p-8 rounded-[3px] hover:border-gold-500/10 hover:bg-stone-900/40 transition-all duration-500 backdrop-blur-sm">
                    <span className="text-[10px] font-bold tracking-[3px] text-gold-500/80 uppercase block mb-1">
                      Step {step.stepNumber}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif text-white mb-3 group-hover:text-gold-400 transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-stone-400 font-light text-sm leading-[1.6]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Lead Card (Leads Ready) at the bottom */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 95, damping: 18, delay: 0.2 }}
                className="relative pl-10 md:pl-14"
              >
                {/* Form dot */}
                <div className="absolute left-[-24px] md:left-[-34px] top-1 w-8 h-8 md:w-10 md:h-10 rounded-full bg-stone-950 border border-gold-500/30 flex items-center justify-center text-gold-400 z-10 shadow-lg">
                  ★
                </div>

                <div className="bg-gradient-to-br from-stone-950 to-stone-900/70 border border-gold-500/20 p-8 rounded-[3px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  <h3 className="text-xl md:text-2xl font-serif text-white mb-2 italic">
                    Ready to transform <br />
                    <span className="not-italic text-gold-500 font-light bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">your living space?</span>
                  </h3>
                  <p className="text-stone-400 font-light text-xs mb-6">
                    Enter your contacts below. Our principal designer will schedule a direct consultation.
                  </p>

                  {formStatus === 'success' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-6 text-center text-gold-400"
                    >
                      <CheckCircle2 size={36} className="mb-3 text-gold-500 animate-[bounce_2s_infinite]" />
                      <h4 className="text-sm font-semibold mb-1">Inquiry Sent Successfully!</h4>
                      <p className="text-[10px] text-stone-500">We will call you within 24 hours.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleMiniSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="Your Name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-stone-950/80 border border-white/10 rounded-[2px] px-3.5 py-2.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-gold-500 transition-colors"
                        />
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-stone-950/80 border border-white/10 rounded-[2px] px-3.5 py-2.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-gold-500 transition-colors"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={formStatus === 'submitting'}
                        className="w-full bg-gold-500 text-stone-950 font-bold uppercase tracking-[1.5px] text-[0.7rem] py-3 rounded-[2px] hover:bg-gold-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-75"
                      >
                        {formStatus === 'submitting' ? 'Submitting...' : 'Book Design Consultation'}
                        <Send size={11} />
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>

      {/* Background decoration glow */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gold-900/[0.01] blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
