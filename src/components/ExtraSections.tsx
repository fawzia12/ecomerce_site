import { motion } from 'motion/react';
import { TESTIMONIALS, FAQS } from '../data';
import { Star, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function Testimonials() {
  return (
    <section className="py-24 bg-stone-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-[1px] bg-gold-500"></div>
            <span className="text-gold-500 font-bold tracking-[3px] uppercase text-xs">
              Client Voices
            </span>
            <div className="w-10 h-[1px] bg-gold-500"></div>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-[4.5rem] font-serif leading-[1.1] text-white italic font-normal">
            What They <span className="not-italic text-gold-500 font-light">Say</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 border border-white/5 p-8 rounded-[2px] flex flex-col backdrop-blur-sm"
            >
              <div className="flex gap-1 text-gold-500 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-white/60 font-light leading-[1.6] mb-8 flex-grow italic">
                "{t.text}"
              </p>
              <div className="mt-auto">
                <h4 className="font-serif text-lg">{t.name}</h4>
                <p className="text-gold-500 text-xs font-bold uppercase tracking-[1px] mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-stone-950 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-[1px] bg-gold-500"></div>
            <span className="text-gold-500 font-bold tracking-[3px] uppercase text-xs">
              Information
            </span>
            <div className="w-10 h-[1px] bg-gold-500"></div>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-[4.5rem] font-serif text-white leading-[1.1] italic font-normal">
            Frequently Asked <span className="not-italic text-gold-500 font-light">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-white/10 bg-white/5 rounded-[2px] overflow-hidden backdrop-blur-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-white/5 transition-colors"
              >
                <span className="font-serif text-lg text-white pr-8">{faq.question}</span>
                <ChevronDown 
                  className={`shrink-0 text-gold-500 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                  size={20} 
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="p-6 pt-0 text-white/60 font-light leading-[1.6]">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
