import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-brand-dark">
      
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-yellow/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-brand-purple uppercase bg-brand-purple/10 rounded-full border border-brand-purple/20">
            Computer Engineering Student
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-brand-cream mb-6 leading-tight glow-halo">
            Front-End Developer <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-yellow to-brand-purple">
              Building Interactive Experiences
            </span>
          </h1>
          <p className="text-lg md:text-xl text-brand-cream/70 mb-8 max-w-lg leading-relaxed">
            Second-year student at P.A. College of Engineering. Specialized in bridging the gap between hardware (IoT) and high-performance UI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#projects" 
              onClick={(e) => scrollToSection(e, '#projects')}
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-black uppercase tracking-widest rounded-md text-white bg-brand-purple hover:bg-brand-yellow hover:text-brand-dark transition-all shadow-lg shadow-brand-purple/10 cursor-pointer glow-halo-box"
            >
              View Projects <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, '#contact')}
              className="inline-flex items-center justify-center px-8 py-3 border border-brand-purple/40 text-base font-medium rounded-md text-brand-cream hover:bg-brand-purple/10 transition-all cursor-pointer"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 glow-halo">
            {/* Abstract decorative rings */}
            <div className="absolute inset-0 border-2 border-brand-purple/20 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-4 border-2 border-brand-yellow/10 rounded-full animate-[spin_25s_linear_infinite_reverse]" />
            
            <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-brand-card shadow-2xl bg-brand-dark glow-container cursor-pointer">
               <img 
                 src="/images/profile.webp" 
                 alt="Mohd Affan" 
                 className="w-full h-full object-cover opacity-90 grayscale hover:grayscale-0 transition-all duration-500"
               />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;