"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const move = (e: MouseEvent) => {
      setEnabled(true);
      x.set(e.clientX - 10);
      y.set(e.clientY - 10);
      const target = e.target as HTMLElement | null;
      setActive(!!target?.closest("a, button, [data-cursor]"));
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="cursor-dot"
      style={{ x: sx, y: sy }}
      animate={{ scale: active ? 2.8 : 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    />
  );
}
