import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronRight, ChevronDown, X, Award, ExternalLink, History } from 'lucide-react';
import { EXPERIENCE_TIMELINE, PROJECTS } from '../constants';
import { Project, TimelineItem } from '../types';
import ProjectModal from './ProjectModal';

const Timeline: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<TimelineItem | null>(null);
  const [showAllModal, setShowAllModal] = useState(false);

  const visibleTimeline = EXPERIENCE_TIMELINE.slice(0, 6);

  useEffect(() => {
    const handleOpenModal = (e: any) => {
      if (e.detail.type === 'milestone') {
        const item = EXPERIENCE_TIMELINE.find(t => t.title.includes(e.detail.title));
        if (item) {
          setSelectedItem(item);
        }
      }
    };
    window.addEventListener('open-portfolio-modal', handleOpenModal);
    return () => window.removeEventListener('open-portfolio-modal', handleOpenModal);
  }, []);

  const getProjectFromTimeline = (item: TimelineItem | null): Project | null => {
    if (!item) return null;
    
    // If it's linked to a project, use the project's data
    if (item.relatedProjectTitle) {
      const found = PROJECTS.find(p => p.title === item.relatedProjectTitle);
      if (found) return found;
    }

    // Otherwise, create a temporary project object for the modal
    return {
      title: item.title,
      description: item.description,
      // Priority: 1. Item Image, 2. Default Image
      image: item.image || "./images/milestone-default.jpg",
      tags: ["Milestone"],
      category: item.type.charAt(0).toUpperCase() + item.type.slice(1),
      features: ["Verified event in professional history.", "Demonstrated growth & expertise."],
    } as Project;
  };

  const activeProject = getProjectFromTimeline(selectedItem);

  return (
    <section id="milestones" className="py-24 bg-brand-dark border-t border-brand-purple/10 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-purple/10 rounded-full border border-brand-purple/20 text-brand-purple text-xs font-bold uppercase tracking-widest mb-4">
             <History size={14} /> Journey Archive
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-brand-cream mb-6">Milestones & Workshops</h2>
          <p className="text-brand-cream/60 max-w-xl mx-auto text-sm md:text-base">Tracing my professional evolution from foundations to advanced engineering.</p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-20 w-px bg-brand-yellow/20 md:-translate-x-1/2 rounded-full"></div>
          <div className="space-y-16 mb-16">
            {visibleTimeline.map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-brand-yellow rounded-full shadow-[0_0_15px_rgba(249,203,153,0.5)] z-10 border-4 border-brand-dark"></div>
                <div className={`w-full md:w-[calc(50%-3rem)] pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pl-10 text-left' : 'md:pr-10 md:text-right'}`}>
                  <div onClick={() => setSelectedItem(item)} className="group bg-brand-card p-6 md:p-8 rounded-2xl glow-container shadow-xl cursor-pointer">
                    <div className={`inline-flex items-center space-x-2 mb-3 px-3 py-1 bg-brand-purple/10 rounded-full border border-brand-purple/20 ${index % 2 !== 0 ? 'md:ml-auto' : ''}`}>
                      <Calendar size={12} className="text-brand-purple" />
                      <span className="text-[10px] font-extrabold text-brand-purple uppercase tracking-widest">{item.date}</span>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-brand-cream mb-2 group-hover:text-brand-yellow transition-colors flex items-center gap-2 md:inline-flex">{item.title} <ChevronRight size={18} className="text-brand-yellow opacity-0 group-hover:opacity-100" /></h3>
                    <p className="text-brand-cream/50 text-xs md:text-sm leading-relaxed line-clamp-2">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center relative z-20 pt-8">
             <button onClick={() => setShowAllModal(true)} className="group inline-flex items-center justify-center px-10 py-4 bg-brand-purple text-white font-black uppercase text-xs tracking-widest rounded-full shadow-lg hover:bg-brand-yellow hover:text-brand-dark transition-all duration-300">All 14 Milestones <ChevronDown size={18} className="ml-2 group-hover:translate-y-1 transition-transform" /></button>
          </div>
        </div>
      </div>
      <ProjectModal project={activeProject} isOpen={!!selectedItem} onClose={() => setSelectedItem(null)} />
      <AnimatePresence>
        {showAllModal && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-8">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAllModal(false)} className="absolute inset-0 bg-brand-dark/98 backdrop-blur-2xl cursor-pointer" />
            <motion.div initial={{ opacity: 0, y: 50, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.98 }} className="relative w-full h-full max-w-4xl bg-brand-card md:rounded-3xl shadow-3xl border border-brand-purple/20 flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
                <div className="p-6 md:p-8 border-b border-brand-purple/10 flex items-center justify-between sticky top-0 bg-brand-card z-10">
                    <div>
                        <h3 className="text-xl md:text-2xl font-black text-brand-cream uppercase tracking-tighter">Full Professional History</h3>
                        <p className="text-[10px] text-brand-purple font-bold tracking-widest uppercase mt-1">{EXPERIENCE_TIMELINE.length} Milestones Recorded</p>
                    </div>
                    <button onClick={() => setShowAllModal(false)} className="p-2 md:p-3 bg-brand-dark/50 hover:bg-brand-purple rounded-full text-brand-cream transition-all hover:rotate-90"><X size={20} /></button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
                    <div className="relative pl-6 md:pl-8 border-l border-brand-yellow/10 space-y-8 md:space-y-10 py-4 max-w-2xl mx-auto">
                        {EXPERIENCE_TIMELINE.map((item, idx) => (
                            <motion.div key={idx} onClick={() => { setShowAllModal(false); setSelectedItem(item); }} className="relative group cursor-pointer">
                                <div className="absolute left-[-29px] md:left-[-39px] top-1.5 w-4 h-4 rounded-full border-2 border-brand-dark bg-brand-yellow shadow-lg"></div>
                                <div className="bg-brand-dark/40 p-5 md:p-6 rounded-2xl border border-transparent glow-container transition-all duration-500">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div>
                                            <span className="text-[9px] font-black text-brand-purple uppercase tracking-widest block mb-1.5">{item.date}</span>
                                            <h4 className="text-lg font-bold text-brand-cream group-hover:text-brand-yellow transition-colors">{item.title}</h4>
                                            <p className="text-brand-cream/50 text-xs mt-2.5 leading-relaxed">{item.description}</p>
                                        </div>
                                        <div className="shrink-0 flex items-center justify-center w-10 h-10 bg-brand-dark/50 rounded-full group-hover:bg-brand-purple group-hover:text-white transition-all"><Award size={20} /></div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Timeline;