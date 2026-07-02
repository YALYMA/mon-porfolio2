"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <div className="code-eyebrow flex items-center gap-2">
            <span>$ chargement du portfolio</span>
            <span className="inline-block h-4 w-2 bg-accent animate-blink" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
