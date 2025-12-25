import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Send, FileText } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! This is a demo form.");
  };

  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('trigger-resume-check'));
  };

  return (
    <footer id="contact" className="bg-brand-dark pt-20 pb-8 border-t border-brand-purple/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* RESUME SECTION */}
        <motion.div 
          id="resume"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 pt-8"
        >
          <div className="bg-brand-card/30 backdrop-blur-xl border border-brand-purple/20 rounded-[40px] p-8 md:p-12 glow-container text-center max-w-4xl mx-auto overflow-hidden relative group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-yellow/50 to-transparent" />
            
            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-yellow/10 rounded-full mb-6 group-hover:scale-110 transition-transform duration-500">
               <FileText className="text-brand-yellow" size={32} />
            </div>
            
            <h3 className="text-2xl md:text-3xl font-black text-brand-cream mb-4 uppercase tracking-tighter">Professional Resume</h3>
            <p className="text-brand-cream/60 mb-8 max-w-lg mx-auto text-sm leading-relaxed">
              Looking for a technical summary of my experience? Explore my journey and find hidden secrets to access my latest CV.
            </p>
            
            <button 
              onClick={handleResumeClick}
              className="group relative inline-flex items-center justify-center px-12 py-5 bg-brand-dark/50 border-2 border-brand-yellow/40 rounded-2xl text-brand-yellow font-black uppercase text-xs tracking-[0.4em] overflow-hidden transition-all hover:bg-brand-yellow hover:text-brand-dark hover:border-brand-yellow active:scale-95 shadow-xl"
            >
              Resume
            </button>
            
            <div className="mt-8 flex justify-center gap-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-brand-purple/20" />
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-brand-cream mb-6">Let's Connect</h2>
            <p className="text-brand-cream/60 mb-8 text-lg leading-relaxed">
              Always open to discussing new engineering projects, creative ideas, or part-time opportunities.
            </p>
            
            <div className="space-y-4">
              <a href={SOCIAL_LINKS.linkedinProfile} target="_blank" rel="noreferrer" className="flex items-center text-brand-cream/80 hover:text-brand-purple transition-colors p-3 bg-brand-card rounded-lg w-fit pr-6 border border-brand-purple/20 shadow-md">
                <Linkedin className="mr-4 text-brand-purple" /> linkedin.com/in/mohammed-affan-79648934a
              </a>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="flex items-center text-brand-cream/80 hover:text-brand-yellow transition-colors p-3 bg-brand-card rounded-lg w-fit pr-6 border border-brand-purple/20 shadow-md">
                <Github className="mr-4 text-brand-yellow" /> github.com/mohd-affan16
              </a>
            </div>

            <div className="mt-12 p-6 bg-brand-purple/5 rounded-xl border border-brand-purple/20">
               <h3 className="text-xl font-semibold text-brand-purple mb-2">Networking</h3>
               <p className="text-brand-cream/50 text-sm">Passionate about connecting with fellow developers and engineering enthusiasts.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-card p-8 rounded-2xl border border-brand-purple/20 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-brand-cream/50 mb-1">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-brand-dark/50 border border-brand-purple/30 rounded-lg px-4 py-3 text-brand-cream focus:outline-none focus:ring-1 focus:ring-brand-purple focus:border-transparent transition-all"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-brand-cream/50 mb-1">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-brand-dark/50 border border-brand-purple/30 rounded-lg px-4 py-3 text-brand-cream focus:outline-none focus:ring-1 focus:ring-brand-purple focus:border-transparent transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-brand-cream/50 mb-1">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-brand-dark/50 border border-brand-purple/30 rounded-lg px-4 py-3 text-brand-cream focus:outline-none focus:ring-1 focus:ring-brand-purple focus:border-transparent transition-all resize-none"
                  placeholder="How can we work together?"
                  required
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full flex items-center justify-center px-6 py-4 border border-transparent rounded-lg text-sm font-black uppercase tracking-widest text-white bg-brand-purple hover:bg-brand-yellow hover:text-brand-dark transition-all shadow-lg"
              >
                Send Message <Send size={18} className="ml-2" />
              </button>
            </form>
          </motion.div>
        </div>

        <div className="border-t border-brand-purple/10 pt-8 text-center">
          <p className="text-brand-cream/30 text-[10px] font-medium uppercase tracking-widest">
            &copy; 2025 Mohd Affan. Handcrafted with Passion, React, and Deep Charcoal Aesthetics.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;