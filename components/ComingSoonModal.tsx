import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock } from 'lucide-react';

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ComingSoonModal: React.FC<ComingSoonModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={onClose} 
            className="absolute inset-0 bg-brand-dark/95 backdrop-blur-xl cursor-pointer" 
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-sm bg-brand-card rounded-3xl border border-brand-purple/20 p-10 shadow-3xl text-center glow-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-brand-dark/50 hover:bg-brand-purple rounded-full text-brand-cream transition-all">
              <X size={18} />
            </button>
            
            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-yellow/10 rounded-full mb-6">
              <Clock className="text-brand-yellow" size={32} />
            </div>
            
            <h2 className="text-4xl font-black text-brand-cream uppercase tracking-tighter mb-2">
              COMING SOON
            </h2>
            <div className="w-12 h-1 bg-brand-yellow mx-auto rounded-full mb-4" />
            <p className="text-brand-cream/60 text-xs font-bold uppercase tracking-widest leading-relaxed">
              Curating the ultimate professional summary.<br />Check back later.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ComingSoonModal;