import React, { useState } from 'react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call for form submission
    setTimeout(() => {
      setFormStatus('success');
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-stone-950 text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-gold-500"></div>
              <span className="text-gold-500 font-bold tracking-[3px] uppercase text-xs">
                Get In Touch
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[4.5rem] font-serif mb-10 leading-[1.1] text-white italic font-normal">
              Let's Discuss Your <br />
              <span className="not-italic text-gold-500 font-light">Next Project.</span>
            </h2>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-[2px] bg-black/40 flex items-center justify-center text-gold-500 shrink-0 border border-white/10">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-lg mb-1">Office Address</h4>
                  <p className="text-white/60 font-light text-sm">{COMPANY_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-[2px] bg-black/40 flex items-center justify-center text-gold-500 shrink-0 border border-white/10">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-lg mb-1">Phone</h4>
                  <a href={`tel:${COMPANY_INFO.phone}`} className="text-white/60 font-light text-sm hover:text-gold-500 transition-colors">
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-[2px] bg-black/40 flex items-center justify-center text-gold-500 shrink-0 border border-white/10">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-lg mb-1">Working Hours</h4>
                  <p className="text-white/60 font-light text-sm">Saturday - Thursday, 10:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full h-64 rounded-[2px] overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3653.1119561085025!2d90.44895017604169!3d23.70183227896425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b7f637ea9153%3A0x3dd5cc0665ed3564!2sSaif%20Interior!5e0!3m2!1sen!2sbd!4v1715000000000!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Saif Interior Location"
              ></iframe>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 p-8 md:p-12 border border-white/5 rounded-[2px] backdrop-blur-sm"
          >
            <h3 className="text-2xl font-serif text-white mb-8">Book a Free Consultation</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-[1px] text-white/50 font-bold mb-2">Full Name</label>
                  <input type="text" id="name" required className="w-full bg-stone-950 border border-white/10 rounded-[2px] px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs uppercase tracking-[1px] text-white/50 font-bold mb-2">Phone Number</label>
                  <input type="tel" id="phone" required className="w-full bg-stone-950 border border-white/10 rounded-[2px] px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="+880" />
                </div>
              </div>
              
              <div>
                <label htmlFor="service" className="block text-xs uppercase tracking-[1px] text-white/50 font-bold mb-2">Service Required</label>
                <select id="service" className="w-full bg-stone-950 border border-white/10 rounded-[2px] px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors appearance-none">
                  <option value="residential">Residential Interior</option>
                  <option value="commercial">Commercial Space</option>
                  <option value="renovation">Renovation</option>
                  <option value="furniture">Custom Furniture</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-[1px] text-white/50 font-bold mb-2">Message Details</label>
                <textarea id="message" rows={4} required className="w-full bg-stone-950 border border-white/10 rounded-[2px] px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors resize-none" placeholder="Tell us about your space and requirements..."></textarea>
              </div>

              <button 
                type="submit" 
                disabled={formStatus === 'submitting'}
                className="w-full bg-gold-500 text-black font-bold tracking-[1px] uppercase text-[0.75rem] py-4 rounded-[2px] hover:bg-gold-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {formStatus === 'submitting' ? 'Sending Request...' : 'Send Request'}
              </button>

              {formStatus === 'success' && (
                <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-sm text-sm text-center">
                  Thank you! Your request has been received. Our team will contact you shortly.
                </div>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
