import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Certificates from './components/Certificates';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ComingSoonModal from './components/ComingSoonModal';
import { motion, AnimatePresence } from 'framer-motion';

const BackgroundGlows = () => {
  const dotPositions = [
    { top: '5%', left: '10%', delay: '0s' },
    { top: '8%', left: '85%', delay: '1.2s' },
    { top: '15%', left: '40%', delay: '3.4s' },
    { top: '22%', left: '70%', delay: '0.8s' },
    { top: '30%', left: '15%', delay: '2.1s' },
    { top: '38%', left: '90%', delay: '4.5s' },
    { top: '45%', left: '30%', delay: '1.7s' },
    { top: '52%', left: '65%', delay: '3.1s' },
    { top: '60%', left: '5%', delay: '0.3s' },
    { top: '68%', left: '80%', delay: '2.9s' },
    { top: '75%', left: '45%', delay: '1.1s' },
    { top: '82%', left: '12%', delay: '4.2s' },
    { top: '90%', left: '88%', delay: '0.5s' },
    { top: '95%', left: '35%', delay: '2.3s' },
    { top: '25%', left: '50%', delay: '5.2s' },
    { top: '55%', left: '20%', delay: '1.9s' },
    { top: '78%', left: '60%', delay: '3.7s' },
    { top: '12%', left: '25%', delay: '0.6s' },
    { top: '88%', left: '30%', delay: '2.8s' },
    { top: '42%', left: '75%', delay: '4.9s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute -top-[10%] -right-[5%] w-[50vw] h-[50vw] bg-brand-yellow/5 rounded-full blur-[120px]" />
      <div className="absolute top-[30%] -left-[10%] w-[30vw] h-[30vw] bg-brand-purple/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-[10%] right-[0%] w-[40vw] h-[40vw] bg-brand-yellow/5 rounded-full blur-[150px]" />
      
      {dotPositions.map((pos, idx) => (
        <div 
          key={idx} 
          className="glow-dot pulse-animation" 
          style={{ 
            top: pos.top, 
            left: pos.left,
            animationDelay: pos.delay
          }} 
        />
      ))}
    </div>
  );
};

function App() {
  const [unlockedEggs, setUnlockedEggs] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<{ message: string; sub: string } | null>(null);
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false);

  useEffect(() => {
    const handleEgg = (e: any) => {
      const egg = e.detail.egg;
      setUnlockedEggs(prev => {
        const next = new Set(prev);
        next.add(egg);
        return next;
      });
    };

    const handleResumeCheck = () => {
      if (unlockedEggs.size >= 4) {
        setIsComingSoonOpen(true);
      } else {
        setToast({ 
          message: "Easter Egg Found?", 
          sub: `Find all four Easter eggs in order to unlock the resume. Progress: ${unlockedEggs.size}/4` 
        });
      }
    };

    window.addEventListener('egg-discovered', handleEgg);
    window.addEventListener('trigger-resume-check', handleResumeCheck);

    return () => {
      window.removeEventListener('egg-discovered', handleEgg);
      window.removeEventListener('trigger-resume-check', handleResumeCheck);
    };
  }, [unlockedEggs]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="bg-brand-dark min-h-screen text-slate-50 font-sans selection:bg-brand-purple selection:text-white relative">
      <BackgroundGlows />
      
      {/* GLOBAL TOAST NOTIFICATION */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-[200] w-full max-w-sm px-4 pointer-events-none"
          >
            <div className="bg-brand-card/90 backdrop-blur-2xl border border-brand-yellow/30 p-6 rounded-2xl shadow-3xl text-center glow-halo">
               <h4 className="text-brand-yellow font-black uppercase text-xs tracking-[0.2em] mb-1">{toast.message}</h4>
               <p className="text-brand-cream/80 text-[10px] font-medium leading-relaxed">{toast.sub}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Certificates />
          <Timeline />
          <Skills />
        </main>
        <Contact />
      </div>

      <ComingSoonModal isOpen={isComingSoonOpen} onClose={() => setIsComingSoonOpen(false)} />
    </div>
  );
}

export default App;