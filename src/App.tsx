import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import { Testimonials, FAQSection } from './components/ExtraSections';
import Contact from './components/Contact';
import { Footer, WhatsAppButton } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-stone-950 text-stone-200 antialiased selection:bg-gold-500 selection:text-stone-950">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Process />
        <Testimonials />
        <FAQSection />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
