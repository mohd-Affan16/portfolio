import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';
import { Skill } from '../types';
import SnakeGameModal from './SnakeGameModal';

const Skills: React.FC = () => {
  const categoriesOrder = ['Tools', 'Soft Skills', 'Back-End/Hardware', 'Front-End'];
  const categories = categoriesOrder.filter(cat => SKILLS.some(s => s.category === cat));
  
  const [activeEgg, setActiveEgg] = useState<string | null>(null);
  const [isSnakeOpen, setIsSnakeOpen] = useState(false);

  const handleSkillClick = (skillName: string) => {
    const scrollTo = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const triggerModal = (type: string, title: string) => {
      window.dispatchEvent(new CustomEvent('open-portfolio-modal', { 
        detail: { type, title } 
      }));
    };

    const markEggFound = (eggKey: string) => {
      window.dispatchEvent(new CustomEvent('egg-discovered', { detail: { egg: eggKey } }));
    };

    if (skillName === 'IoT / ESP8266') {
      scrollTo('projects');
      setTimeout(() => triggerModal('project', 'Smart Medicine Reminder Box'), 500);
      return;
    }
    
    if (skillName === 'C / C++') {
      scrollTo('certificates');
      setTimeout(() => triggerModal('cert', 'C Programming'), 500);
      return;
    }

    if (skillName === 'AWS Basics') {
      scrollTo('certificates');
      setTimeout(() => triggerModal('cert', 'AWSome Day'), 500);
      return;
    }

    if (skillName === 'Leadership') {
      scrollTo('milestones');
      setTimeout(() => triggerModal('milestone', 'FusionXAI Hackathon Debut'), 500);
      return;
    }

    if (skillName === 'Touch Typing') {
      scrollTo('certificates');
      setTimeout(() => triggerModal('cert', 'Typing Mastery'), 500);
      return;
    }

    if (skillName === 'Fusion 360') {
      scrollTo('milestones');
      setTimeout(() => triggerModal('milestone', 'IEEE Fusion 360 Workshop'), 500);
      return;
    }

    if (activeEgg) return; 

    if (skillName === 'HTML5') {
      setActiveEgg('HTML');
      markEggFound('html');
      const elements = Array.from(document.querySelectorAll('section, h1, h2, p, button, a, img, nav, [class*="bg-brand-card"]'));
      const originalTransforms: { el: HTMLElement, style: string }[] = [];
      elements.forEach(el => {
        const htmlEl = el as HTMLElement;
        originalTransforms.push({ el: htmlEl, style: htmlEl.getAttribute('style') || '' });
        const randomX = (Math.random() - 0.5) * 120;
        const randomY = (Math.random() - 0.5) * 120;
        const randomRot = (Math.random() - 0.5) * 45;
        htmlEl.style.transition = 'all 1s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
        htmlEl.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRot}deg)`;
      });
      setTimeout(() => {
        originalTransforms.forEach(item => item.el.setAttribute('style', item.style));
        setActiveEgg(null);
      }, 10000);
    } else if (skillName === 'CSS3') {
      setActiveEgg('CSS');
      markEggFound('css');
      const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
      const styles = Array.from(document.querySelectorAll('style'));
      const originalBodyStyle = document.body.getAttribute('style') || '';
      links.forEach(l => (l as HTMLLinkElement).disabled = true);
      styles.forEach(s => (s as HTMLStyleElement).disabled = true);
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#000000';
      setTimeout(() => {
        links.forEach(l => (l as HTMLLinkElement).disabled = false);
        styles.forEach(s => (s as HTMLStyleElement).disabled = false);
        document.body.setAttribute('style', originalBodyStyle);
        setActiveEgg(null);
      }, 10000);
    } else if (skillName.includes('JavaScript')) {
      setActiveEgg('JS');
      markEggFound('js');
      // Freeze logic: Create an invisible blocking overlay that captures all events
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;cursor:wait;background:transparent;';
      document.body.appendChild(overlay);
      
      // Visual cue that it's frozen
      document.body.style.userSelect = 'none';

      setTimeout(() => {
        overlay.remove();
        document.body.style.userSelect = 'auto';
        setActiveEgg(null);
      }, 10000);
    } else if (skillName.includes('Python')) {
      setIsSnakeOpen(true);
      markEggFound('python');
      scrollTo('projects');
    }
  };

  return (
    <section id="skills" className="py-24 bg-transparent border-t border-brand-purple/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-brand-cream mb-6 glow-halo">Technical Arsenal</h2>
          <div className="w-20 h-1 bg-brand-purple mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, idx) => (
                <motion.div 
                    key={category}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-brand-card/40 backdrop-blur-sm p-6 rounded-2xl glow-container shadow-2xl group"
                >
                    <h3 className="text-[10px] font-black text-brand-yellow mb-6 border-b border-brand-purple/10 pb-3 uppercase tracking-[0.3em]">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                        {SKILLS.filter(s => s.category === category).map((skill: Skill) => (
                            <button 
                                key={skill.name}
                                onClick={() => handleSkillClick(skill.name)}
                                className="px-4 py-2 rounded-lg text-[11px] font-bold border transition-all duration-300
                                  bg-brand-dark/60 text-brand-cream/70 border-brand-purple/10
                                  hover:bg-brand-dark/80 hover:border-brand-yellow/80 hover:text-brand-yellow active:scale-95 cursor-pointer"
                            >
                                {skill.name}
                            </button>
                        ))}
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
      <SnakeGameModal isOpen={isSnakeOpen} onClose={() => setIsSnakeOpen(false)} />
    </section>
  );
};

export default Skills;