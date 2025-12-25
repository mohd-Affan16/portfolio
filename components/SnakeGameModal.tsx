import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, RotateCcw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

interface SnakeGameModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GRID_SIZE = 16;
const INITIAL_SNAKE = [[8, 8], [8, 9], [8, 10]];
const INITIAL_DIRECTION = [0, -1]; // Up

const SnakeGameModal: React.FC<SnakeGameModalProps> = ({ isOpen, onClose }) => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState([4, 4]);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  
  const moveSnake = useCallback(() => {
    if (gameOver || !gameStarted) return;

    const newSnake = [...snake];
    const head = [newSnake[0][0] + direction[0], newSnake[0][1] + direction[1]];

    if (head[0] < 0 || head[0] >= GRID_SIZE || head[1] < 0 || head[1] >= GRID_SIZE) {
      setGameOver(true);
      return;
    }

    if (newSnake.some(seg => seg[0] === head[0] && seg[1] === head[1])) {
      setGameOver(true);
      return;
    }

    newSnake.unshift(head);

    if (head[0] === food[0] && head[1] === food[1]) {
      setScore(s => s + 10);
      setFood([
        Math.floor(Math.random() * GRID_SIZE),
        Math.floor(Math.random() * GRID_SIZE)
      ]);
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, direction, food, gameOver, gameStarted]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 160);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': case 'w': if (direction[1] !== 1) setDirection([0, -1]); break;
        case 'ArrowDown': case 's': if (direction[1] !== -1) setDirection([0, 1]); break;
        case 'ArrowLeft': case 'a': if (direction[0] !== 1) setDirection([-1, 0]); break;
        case 'ArrowRight': case 'd': if (direction[0] !== -1) setDirection([1, 0]); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setGameStarted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-brand-dark/95 backdrop-blur-xl" />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-sm bg-brand-card rounded-3xl border border-brand-purple/20 p-5 shadow-3xl glow-halo-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-black text-brand-cream uppercase tracking-widest">
                   Snake Engine
                </h3>
                <p className="text-[9px] text-brand-purple font-bold tracking-[0.2em] uppercase">Score: {score}</p>
              </div>
              <button onClick={onClose} className="p-1.5 bg-brand-dark/50 hover:bg-brand-purple rounded-full text-brand-cream transition-all">
                <X size={18} />
              </button>
            </div>

            <div 
              className="relative aspect-square w-full bg-brand-dark rounded-xl border-4 border-brand-card overflow-hidden grid"
              style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
            >
              {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
                const x = i % GRID_SIZE;
                const y = Math.floor(i / GRID_SIZE);
                const isSnake = snake.some(seg => seg[0] === x && seg[1] === y);
                const isHead = snake[0][0] === x && snake[0][1] === y;
                const isFood = food[0] === x && food[1] === y;

                return (
                  <div 
                    key={i} 
                    className={`${
                      isHead ? 'bg-brand-purple scale-110 z-10' : 
                      isSnake ? 'bg-brand-purple/60' : 
                      isFood ? 'bg-brand-yellow animate-pulse rounded-full shadow-[0_0_8px_#F9CB99]' : 
                      ''
                    }`}
                  />
                );
              })}

              {!gameStarted && !gameOver && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-dark/80 backdrop-blur-sm p-4 text-center">
                  <Play size={40} className="text-brand-yellow mb-4" />
                  <button onClick={() => setGameStarted(true)} className="px-6 py-2 bg-brand-purple text-white font-black uppercase text-[10px] tracking-widest rounded-full">
                    Execute Script
                  </button>
                </div>
              )}

              {gameOver && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-dark/90 backdrop-blur-sm p-4 text-center">
                  <h4 className="text-xl font-black text-brand-cream uppercase mb-2">Null Pointer</h4>
                  <p className="text-brand-purple text-xs font-bold mb-4">Final Score: {score}</p>
                  <button onClick={resetGame} className="flex items-center gap-2 px-6 py-2 bg-brand-yellow text-brand-dark font-black uppercase text-[10px] tracking-widest rounded-full">
                    <RotateCcw size={14} /> Rebuild
                  </button>
                </div>
              )}
            </div>

            {/* Desktop Navigation Helper - UPDATED WITH ALL 4 DIRECTIONS */}
            <div className="mt-4 flex flex-col items-center gap-2 hidden md:flex">
                <div className="p-2 bg-brand-dark rounded border border-brand-purple/20 text-brand-cream flex items-center gap-1.5"><ArrowUp size={12} /> <span className="text-[9px] font-bold">W / UP</span></div>
                <div className="flex gap-2">
                   <div className="p-2 bg-brand-dark rounded border border-brand-purple/20 text-brand-cream flex items-center gap-1.5"><ArrowLeft size={12} /> <span className="text-[9px] font-bold">A</span></div>
                   <div className="p-2 bg-brand-dark rounded border border-brand-purple/20 text-brand-cream flex items-center gap-1.5"><ArrowDown size={12} /> <span className="text-[9px] font-bold">S</span></div>
                   <div className="p-2 bg-brand-dark rounded border border-brand-purple/20 text-brand-cream flex items-center gap-1.5"><ArrowRight size={12} /> <span className="text-[9px] font-bold">D</span></div>
                </div>
                <span className="text-[8px] text-brand-cream/40 uppercase tracking-widest mt-1">Full Movement Logic Implemented</span>
            </div>

            {/* Mobile Controls */}
            <div className="mt-4 grid grid-cols-3 gap-1.5 max-w-[140px] mx-auto md:hidden">
                <div />
                <button onTouchStart={() => direction[1] !== 1 && setDirection([0, -1])} className="p-3 bg-brand-dark rounded-lg flex justify-center border border-brand-purple/20"><ArrowUp size={16} /></button>
                <div />
                <button onTouchStart={() => direction[0] !== 1 && setDirection([-1, 0])} className="p-3 bg-brand-dark rounded-lg flex justify-center border border-brand-purple/20"><ArrowLeft size={16} /></button>
                <button onTouchStart={() => direction[1] !== -1 && setDirection([0, 1])} className="p-3 bg-brand-dark rounded-lg flex justify-center border border-brand-purple/20"><ArrowDown size={16} /></button>
                <button onTouchStart={() => direction[0] !== -1 && setDirection([1, 0])} className="p-3 bg-brand-dark rounded-lg flex justify-center border border-brand-purple/20"><ArrowRight size={16} /></button>
            </div>
            
            <p className="mt-4 text-center text-[8px] text-brand-cream/30 uppercase tracking-[0.2em]">
               Python Logic Implementation v3.2
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SnakeGameModal;