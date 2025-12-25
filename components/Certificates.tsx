import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATES } from '../constants';
import { Certificate, Project } from '../types';
import ProjectModal from './ProjectModal';

const Certificates: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [activeCertIdx, setActiveCertIdx] = useState<number | null>(null);

  useEffect(() => {
    const handleOpenModal = (e: any) => {
      if (e.detail.type === 'cert') {
        const certIndex = CERTIFICATES.findIndex(c => c.title.includes(e.detail.title));
        if (certIndex !== -1) {
          setSelectedCert(CERTIFICATES[certIndex]);
          setActiveCertIdx(certIndex);
        }
      }
    };
    window.addEventListener('open-portfolio-modal', handleOpenModal);
    return () => window.removeEventListener('open-portfolio-modal', handleOpenModal);
  }, []);

  const certToProject = (cert: Certificate | null): Project | null => {
    if (!cert) return null;
    return {
      title: cert.title,
      description: cert.description,
      image: cert.image,
      tags: cert.skills,
      category: "Certification",
      features: [
        `Issued by: ${cert.issuer}`,
        `Completion Date: ${cert.date}`,
        ...cert.skills.map(s => `Mastered: ${s}`)
      ],
      liveLink: cert.link
    } as Project;
  };

  return (
    <section id="certificates" className="py-24 bg-brand-dark border-t border-brand-purple/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-brand-cream mb-6">Credential Archive</h2>
          <div className="w-20 h-1 bg-brand-yellow mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert, idx) => {
            const isActive = activeCertIdx === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => { setSelectedCert(cert); setActiveCertIdx(idx); }}
                className={`group p-8 rounded-[28px] border transition-all duration-500 cursor-pointer 
                  ${isActive 
                    ? 'glow-container bg-brand-yellow text-brand-dark border-brand-yellow shadow-[0_0_50px_rgba(249,203,153,0.5)]' 
                    : 'bg-brand-card border-brand-purple/10 glow-container shadow-xl'}`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 rounded-2xl transition-all duration-500 
                    ${isActive ? 'bg-brand-dark text-brand-yellow' : 'bg-brand-purple/10 text-brand-purple group-hover:bg-brand-yellow group-hover:text-brand-dark'}`}>
                    <Award size={28} />
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${isActive ? 'text-brand-dark/60' : 'text-brand-cream/30'}`}>{cert.date}</span>
                </div>
                <h3 className={`text-xl font-black mb-2 transition-colors ${isActive ? 'text-brand-dark' : 'text-brand-cream'}`}>{cert.title}</h3>
                <p className={`text-xs font-black mb-6 uppercase tracking-widest ${isActive ? 'text-brand-dark/80' : 'text-brand-purple'}`}>{cert.issuer}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {cert.skills.slice(0, 3).map(skill => (
                    <span key={skill} className={`text-[9px] px-2.5 py-1 rounded-lg border font-bold uppercase tracking-widest ${isActive ? 'bg-brand-dark/10 border-brand-dark/20 text-brand-dark/70' : 'bg-brand-dark/50 text-brand-cream/40 border-brand-purple/10'}`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <ProjectModal project={certToProject(selectedCert)} isOpen={!!selectedCert} onClose={() => { setSelectedCert(null); setActiveCertIdx(null); }} />
    </section>
  );
};

export default Certificates;