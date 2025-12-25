import React, { useState } from 'react';
import { Menu, X, Github, ExternalLink, FileText } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Milestones", href: "#milestones" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const handleResumeNavClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector('#resume');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-dark/90 backdrop-blur-lg border-b border-brand-purple/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-xl font-bold bg-gradient-to-r from-brand-purple to-brand-yellow bg-clip-text text-transparent">
              Mohd Affan
            </span>
          </div>
          
          <div className="hidden md:flex items-center">
            <div className="flex items-center space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-brand-cream/70 hover:text-brand-purple py-2 text-sm font-medium transition-colors cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={handleResumeNavClick}
                className="text-brand-yellow/80 hover:text-brand-yellow py-2 text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <FileText size={16} /> Resume
              </button>
              <div className="h-6 w-px bg-brand-purple/20 mx-2" />
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="text-brand-cream/70 hover:text-brand-purple transition-colors flex items-center py-2"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-cream hover:text-brand-purple focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-dark/95 backdrop-blur-xl border-b border-brand-purple/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-brand-cream/80 hover:text-brand-purple block px-3 py-2 rounded-md text-base font-medium cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={handleResumeNavClick}
              className="text-brand-yellow w-full text-left px-3 py-2 rounded-md text-base font-bold flex items-center gap-2"
            >
              <FileText size={18} /> Resume
            </button>
            <a
               href={SOCIAL_LINKS.github}
               target="_blank"
               rel="noreferrer"
               className="flex items-center text-brand-cream/80 hover:text-brand-purple px-3 py-2 rounded-md text-base font-medium"
            >
              GitHub Profile <ExternalLink size={16} className="ml-2"/>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;