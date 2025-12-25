import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { ABOUT_TEXT } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-transparent relative border-b border-brand-purple/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-cream mb-4">About Me</h2>
          <div className="w-20 h-1 bg-brand-purple mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="bg-brand-card/80 backdrop-blur-md p-8 rounded-2xl glow-container shadow-xl"
        >
          <p className="text-brand-cream/80 leading-relaxed mb-8 text-lg text-center md:text-left">
            {ABOUT_TEXT}
          </p>
          
          <div className="bg-brand-dark/40 p-6 rounded-xl border border-brand-purple/10">
            <div className="flex items-center justify-center md:justify-start">
              <div className="bg-brand-purple/20 p-3 rounded-full mr-4">
                 < GraduationCap className="text-brand-purple" size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-cream">B.E. Computer Engineering</h4>
                <p className="text-brand-cream/60">P.A. College of Engineering, Mangalore</p>
                <div className="flex items-center gap-3 mt-1 justify-center md:justify-start">
                   <span className="text-sm font-bold text-brand-yellow">2024 – 2028</span>
                   <span className="text-brand-cream/30 text-xs">•</span>
                   <span className="text-sm text-brand-cream/50">VTU Affiliated</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;