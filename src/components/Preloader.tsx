"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const done = count >= 100;

  useEffect(() => {
    lenis?.stop();
    // Reduced motion: skip the counting drama, fill (almost) instantly.
    if (reduce) {
      const t = setTimeout(() => setCount(100), 0);
      return () => clearTimeout(t);
    }
    let n = 0;
    const id = setInterval(() => {
      n = Math.min(100, n + Math.floor(Math.random() * 8) + 3);
      setCount(n);
      if (n >= 100) clearInterval(id);
    }, 110);
    return () => clearInterval(id);
  }, [lenis, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-vintage-dark"
      initial={{ y: 0, opacity: 1 }}
      // Reduced motion: fade out (transform disabled) instead of sliding the curtain up.
      animate={done ? (reduce ? { opacity: 0 } : { y: "-100%" }) : { y: 0 }}
      transition={{
        duration: reduce ? 0.4 : 1,
        ease: [0.76, 0, 0.24, 1],
        delay: done && !reduce ? 0.35 : 0,
      }}
      onAnimationComplete={() => {
        if (done) {
          lenis?.start();
          onComplete();
        }
      }}
    >
      <div className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-vintage-tan">
        Yohanes Vito · Portfolio
      </div>
      <div className="font-serif text-[24vw] font-bold leading-none text-vintage-cream tabular-nums">
        {count}
      </div>
      <div className="mt-6 h-px w-56 overflow-hidden bg-vintage-gray">
        <motion.div
          className="h-full bg-vintage-tan"
          initial={{ width: "0%" }}
          animate={{ width: `${count}%` }}
          transition={{ ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
