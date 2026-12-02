import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroLoaderProps {
  onComplete: () => void;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      setExiting(true);
      const t = setTimeout(onComplete, 200);
      return () => clearTimeout(t);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 11) + 7;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setExiting(true), 260);
        setTimeout(onComplete, 1050);
      } else {
        setProgress(current);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="loader-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-6%' }}
          transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#050505] px-8 py-10 text-platinum"
          aria-label="Loading NOCTIVÈRE experience"
        >
          <div className="flex w-full max-w-6xl items-center justify-between font-mono text-[10px] tracking-[0.3em] text-ash">
            <span>PARIS · CONCEPT ATELIER</span>
            <span>ARCHIVE 2026</span>
          </div>

          <div className="flex flex-col items-center">
            <motion.svg
              width="52"
              height="68"
              viewBox="0 0 52 68"
              fill="none"
              className="mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.rect
                x="18"
                y="6"
                width="16"
                height="12"
                stroke="#c8cbd2"
                strokeWidth="1"
                strokeDasharray="60"
                initial={{ strokeDashoffset: 60, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              />
              <motion.rect
                x="21"
                y="18"
                width="10"
                height="5"
                fill="#73747c"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              />
              <motion.rect
                x="10"
                y="23"
                width="32"
                height="39"
                rx="1.5"
                stroke="#eceef2"
                strokeWidth="1"
                strokeDasharray="150"
                initial={{ strokeDashoffset: 150, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 1.0, ease: 'easeInOut' }}
              />
              <motion.line
                x1="26"
                y1="23"
                x2="26"
                y2="56"
                stroke="rgba(200,203,210,0.35)"
                strokeWidth="0.75"
                strokeDasharray="40"
                initial={{ strokeDashoffset: 40, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.7 }}
              />
            </motion.svg>

            <motion.div
              initial={{ opacity: 0, letterSpacing: '0.55em' }}
              animate={{ opacity: 1, letterSpacing: '0.38em' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl font-medium uppercase tracking-[0.38em] text-platinum sm:text-3xl"
            >
              NOCTIVÈRE
            </motion.div>

            <div className="mt-6 h-[1px] w-48 overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-ash via-white to-silver transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex w-full max-w-6xl items-center justify-between font-mono text-[10px] tracking-[0.28em] text-ash">
            <span>OLFACTORY ARCHITECTURE</span>
            <span className="text-silver">{String(progress).padStart(3, '0')}%</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
