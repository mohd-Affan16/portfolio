import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Maximize2, Linkedin } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import ProjectModal from './ProjectModal';

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const categories = ['All', 'Web Dev', 'Embedded / IoT', 'Python'];

  const filteredProjects = PROJECTS.filter(project => 
    activeCategory === 'All' || project.category === activeCategory
  );

  // Listen for internal navigation events
  useEffect(() => {
    const handleOpenModal = (e: any) => {
      if (e.detail.type === 'project') {
        const project = PROJECTS.find(p => p.title.includes(e.detail.title));
        if (project) {
          setSelectedProject(project);
        }
      }
    };
    window.addEventListener('open-portfolio-modal', handleOpenModal);
    return () => window.removeEventListener('open-portfolio-modal', handleOpenModal);
  }, []);

  return (
    <section id="projects" className="py-20 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-cream mb-4">Featured Projects</h2>
          <p className="text-brand-cream/60 max-w-2xl mx-auto mb-10">
            A portfolio of practical engineering and software design.
          </p>
          
          <div className="flex justify-center w-full">
            <div className="inline-flex p-1 bg-brand-card/50 backdrop-blur-sm border border-brand-purple/20 rounded-full overflow-x-auto max-w-full no-scrollbar">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className="relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors outline-none whitespace-nowrap"
                >
                  {activeCategory === category && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-brand-purple rounded-full shadow-[0_4px_12px_rgba(104,155,138,0.3)]"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 transition-colors duration-200 ${
                    activeCategory === category 
                      ? 'text-white font-bold' 
                      : 'text-brand-cream/60 hover:text-brand-cream'
                  }`}>
                    {category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
                className="group bg-brand-card rounded-xl overflow-hidden glow-container shadow-2xl cursor-pointer relative"
              >
                <div className="relative h-48 overflow-hidden bg-brand-dark">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transform group-hover:scale-105 transition-all duration-500" />
                  <div className="absolute inset-0 bg-brand-purple/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-brand-dark/90 p-3 rounded-full backdrop-blur-sm transform scale-50 group-hover:scale-100 transition-transform">
                      <Maximize2 className="text-brand-yellow" size={24} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-cream group-hover:text-brand-purple transition-colors mb-2">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] px-2 py-1 rounded bg-brand-dark/60 text-brand-cream/60 border border-brand-purple/20">{tag}</span>
                    ))}
                  </div>
                  <p className="text-brand-cream/60 mb-6 text-sm line-clamp-3 leading-relaxed">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <ProjectModal project={selectedProject} isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </section>
  );
};

export default Projects;