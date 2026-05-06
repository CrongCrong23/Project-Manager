import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ onComplete }) => {
  const [stage, setStage] = useState(0); // 0: Kanban, 1: Name, 2: Done

  useEffect(() => {
    // Sequence the animation
    const kanbanTimer = setTimeout(() => setStage(1), 2500); // Kanban takes 2.5s
    const nameTimer = setTimeout(() => setStage(2), 4000); // Name shows for 1.5s
    const completeTimer = setTimeout(() => onComplete(), 4500); // Tell parent we're done

    return () => {
      clearTimeout(kanbanTimer);
      clearTimeout(nameTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage < 2 && (
        <motion.div
          className="fixed inset-0 z-[10000] bg-background flex flex-col items-center justify-center overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {stage === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center w-full max-w-md px-4"
            >
              <div className="font-mono text-xs text-primary mb-8 tracking-widest uppercase">
                Loading Portfolio...
              </div>
              
              <div className="flex gap-4 w-full justify-between">
                {/* Columns */}
                {['TO DO', 'IN PROGRESS', 'DONE'].map((col, colIdx) => (
                  <div key={col} className="flex-1 border border-border rounded-lg bg-surface/50 p-3 h-48 relative overflow-hidden">
                    <div className="font-mono text-[10px] text-muted mb-3 border-b border-border pb-2">{col}</div>
                    
                    {/* Cards - We animate 3 cards moving through columns */}
                    {[0, 1, 2].map((cardIdx) => {
                      // Calculate positions based on a timeline
                      const delay = cardIdx * 0.4;
                      return (
                        <motion.div
                          key={cardIdx}
                          className="bg-white border border-border shadow-sm rounded p-2 mb-2 h-10 w-full absolute left-3 right-3"
                          style={{ width: 'calc(100% - 24px)' }}
                          initial={{ top: 40 + cardIdx * 48, x: colIdx === 0 ? 0 : -200, opacity: colIdx === 0 ? 1 : 0 }}
                          animate={{
                            x: colIdx === 0 ? [0, 150, 300] : colIdx === 1 ? [-150, 0, 150] : [-300, -150, 0],
                            opacity: [colIdx === 0 ? 1 : 0, colIdx === 1 ? 1 : 0, colIdx === 2 ? 1 : 0],
                            top: 40 + cardIdx * 48
                          }}
                          transition={{
                            duration: 1.5,
                            times: [0, 0.5, 1],
                            delay: delay,
                            ease: "easeInOut"
                          }}
                        >
                          <div className="h-1.5 w-1/3 bg-border rounded-full mb-1"></div>
                          <div className="h-1.5 w-2/3 bg-border/50 rounded-full"></div>
                        </motion.div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {stage === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h1 className="font-display text-5xl md:text-7xl font-bold text-primary tracking-tight">
                ELARA VANCE
              </h1>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
