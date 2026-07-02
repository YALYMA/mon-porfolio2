"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringLink, setHoveringLink] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40 });
  const springY = useSpring(y, { stiffness: 500, damping: 40 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- détection de capacité pointeur fine, uniquement disponible côté client
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX - 8);
      y.set(e.clientY - 8);
    };
    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setHoveringLink(!!target.closest("a, button, [role='button']"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[70] mix-blend-difference"
      style={{ x: springX, y: springY }}
      aria-hidden="true"
    >
      <motion.div
        className="rounded-full bg-white"
        animate={{
          width: hoveringLink ? 32 : 16,
          height: hoveringLink ? 32 : 16,
          x: hoveringLink ? -8 : 0,
          y: hoveringLink ? -8 : 0,
        }}
        transition={{ duration: 0.15 }}
      />
    </motion.div>
  );
}
