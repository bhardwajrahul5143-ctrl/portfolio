import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setDone(true);
          setTimeout(onComplete, 600);
          return 100;
        }
        return p + 3;
      });
    }, 35);
    return () => clearInterval(interval);
  }, [onComplete]);

  if (done && progress >= 100) {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-surface-dark"
      />
    );
  }

  return (
    <motion.div
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-surface-dark"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-8 font-display text-3xl font-bold text-white"
      >
        AM<span className="text-brand-400">.</span>
      </motion.div>
      <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10">
        <div className="h-full bg-gradient-brand transition-all duration-100" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-4 text-sm text-slate-400">{progress}%</p>
    </motion.div>
  );
}
