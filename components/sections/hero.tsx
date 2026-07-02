"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24"
    >
      <div className="code-grid-bg absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="glow-orb -top-32 -left-20 h-96 w-96 bg-primary -z-10"
        aria-hidden="true"
      />
      <div
        className="glow-orb top-20 -right-32 h-[28rem] w-[28rem] bg-accent-vivid -z-10"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          $ status --{site.status.toLowerCase().replace(/\s+/g, "-")}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl gradient-text"
        >
          {site.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-xl text-muted sm:text-2xl"
        >
          {site.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/90 sm:text-lg"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-2 flex items-center gap-1.5 text-sm text-muted"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {site.location}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a href={site.cvUrl} download>
            <Button size="lg">
              <Download className="h-4 w-4" aria-hidden="true" />
              Télécharger mon CV
            </Button>
          </a>
          <a href="#projets">
            <Button size="lg" variant="outline">
              Voir mes projets
            </Button>
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#stats"
        aria-label="Défiler vers le contenu"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
