import { COMPANY_INFO } from '../data';
import { Facebook, Instagram, Linkedin, MessageCircle } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="bg-stone-900 border-t border-white/5 text-white/50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gold-500 rounded-[2px] flex items-center justify-center font-bold text-black text-sm">S</div>
              <span className="text-lg md:text-xl font-bold tracking-[2px] uppercase text-white">Saif Interior</span>
            </div>
            <p className="font-light text-sm leading-relaxed max-w-sm mb-6">
              Elevating spaces through thoughtful design, premium materials, and flawless execution. We create environments that inspire.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-[2px] bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-[2px] bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-[2px] bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-[1px] text-xs">Quick Links</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#home" className="hover:text-gold-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Our Services</a></li>
              <li><a href="#portfolio" className="hover:text-gold-500 transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-gold-500 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-[1px] text-xs">Legal</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light">
          <p>&copy; {year} {COMPANY_INFO.name}. All rights reserved.</p>
          <p>Designed with excellence.</p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  const whatsappNumber = COMPANY_INFO.phone.replace(/[^0-9]/g, ''); // Extract digits
  
  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=Hello%20Saif%20Interior,%20I%20would%20like%20to%20discuss%20a%20project.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-[#25D366]/30 transition-all duration-300 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-white text-stone-900 text-xs font-medium px-3 py-1.5 rounded-sm shadow-sm whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300">
        Chat with us
      </span>
    </a>
  );
}
