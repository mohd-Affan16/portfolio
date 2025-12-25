import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Github, ExternalLink, Linkedin, Trophy, BookOpen, Lightbulb } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetails: React.FC<{ project: Project }> = ({ project }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const images = project.gallery && project.gallery.length > 0 
    ? project.gallery 
    : [project.image];

  useEffect(() => {
    setCurrentSlide(0);
  }, [project]);

  const nextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full overflow-hidden">
        {/* Image Carousel */}
        <div className="w-full lg:w-[50%] h-[30vh] md:h-[45vh] lg:h-full bg-brand-dark relative flex items-center justify-center group overflow-hidden shrink-0 border-b lg:border-b-0 lg:border-r border-brand-purple/20">
          <AnimatePresence mode="wait">
            <motion.img
              key={`${project.title}-${currentSlide}`}
              src={images[currentSlide]}
              alt={`Slide ${currentSlide + 1}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover grayscale opacity-80"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-transparent to-transparent lg:hidden pointer-events-none" />

          {images.length > 1 && (
            <>
              <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-brand-dark/80 hover:bg-brand-purple text-white rounded-full transition-all z-10">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-brand-dark/80 hover:bg-brand-purple text-white rounded-full transition-all z-10">
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        {/* Content (Scrollable) */}
        <div className="w-full lg:w-[50%] h-full flex flex-col bg-brand-card overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
            <style dangerouslySetInnerHTML={{ __html: `
              .custom-scrollbar::-webkit-scrollbar { width: 6px; }
              .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
              .custom-scrollbar::-webkit-scrollbar-thumb { background: #689B8A; border-radius: 10px; }
            `}} />
            
            <div className="mb-8">
              <span className="text-[10px] font-black text-brand-purple uppercase tracking-[0.2em] px-3 py-1 bg-brand-purple/10 rounded border border-brand-purple/20 mb-3 inline-block">
                {project.category}
              </span>
              <h2 className="text-2xl md:text-4xl font-black text-brand-cream mb-4 leading-tight glow-halo">{project.title}</h2>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] px-2.5 py-1 rounded bg-brand-dark/50 text-brand-cream/60 border border-brand-purple/10 font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-[11px] font-black text-brand-cream uppercase tracking-widest mb-3 opacity-40 flex items-center gap-2">
                   <BookOpen size={14} /> Narrative
                </h3>
                <p className="leading-relaxed text-base text-brand-cream/70">
                  {project.description}
                </p>
              </div>

              {project.achievements && (
                <div className="p-5 bg-brand-yellow/5 border border-brand-yellow/10 rounded-2xl">
                   <h3 className="text-[11px] font-black text-brand-yellow uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Trophy size={14} /> Key Results
                   </h3>
                   <ul className="space-y-2">
                     {project.achievements.map((item, idx) => (
                       <li key={idx} className="text-[12px] text-brand-cream/80 flex gap-2">
                          <span className="text-brand-yellow shrink-0">★</span> {item}
                       </li>
                     ))}
                   </ul>
                </div>
              )}

              {project.lessons && (
                <div className="bg-brand-purple/5 p-5 rounded-2xl border border-brand-purple/10">
                   <h3 className="text-[11px] font-black text-brand-purple uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Lightbulb size={14} /> Engineering Lesson
                   </h3>
                   <p className="italic text-sm text-brand-cream/60 leading-relaxed">
                      "{project.lessons}"
                   </p>
                </div>
              )}
            </div>

            {/* Re-designed Buttons (Request 1) */}
            <div className="mt-12 space-y-3 pb-8">
              {project.liveLink && (
                <a 
                  href={project.liveLink} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="group relative w-full flex items-center justify-center py-5 bg-brand-purple text-brand-dark font-black uppercase text-sm tracking-[0.3em] overflow-hidden transition-all hover:bg-brand-yellow shadow-[0_0_30px_rgba(104,155,138,0.3)] hover:shadow-[0_0_40px_rgba(249,203,153,0.4)] border-2 border-brand-purple hover:border-brand-yellow"
                >
                  <ExternalLink size={20} className="mr-3 group-hover:scale-125 transition-transform" /> 
                  Live Experience
                </a>
              )}
              
              <div className="grid grid-cols-2 gap-3">
                {project.linkedinPost && (
                  <a href={project.linkedinPost} target="_blank" rel="noreferrer" className="flex items-center justify-center text-[11px] font-black uppercase tracking-widest bg-brand-card hover:bg-brand-purple/10 border border-brand-purple/30 text-brand-cream py-4 rounded-xl transition-all">
                    <Linkedin size={16} className="mr-2" /> The Story
                  </a>
                )}
                {project.repoLink && (
                  <a href={project.repoLink} target="_blank" rel="noreferrer" className="flex items-center justify-center text-[11px] font-black uppercase tracking-widest border border-brand-purple/20 hover:bg-brand-dark py-4 rounded-xl transition-all">
                    <Github size={16} className="mr-2" /> Codebase
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
    </div>
  );
};

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 lg:p-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-brand-dark/95 backdrop-blur-md cursor-pointer" />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 30 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="relative w-full h-full md:max-h-[95vh] max-w-7xl bg-brand-card md:rounded-[32px] shadow-3xl overflow-hidden flex border border-brand-purple/20 glow-halo-box" onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} className="absolute top-6 right-6 z-[110] p-2 bg-brand-dark/70 hover:bg-brand-purple rounded-full text-white transition-all hover:scale-110 hover:rotate-90">
              <X size={20} />
            </button>
            <div className="w-full h-full">
               <ProjectDetails project={project} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;