"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { about, site } from "@/lib/data";

export function About() {
  return (
    <section id="a-propos" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" eyebrow="À propos" title="Qui je suis" />

        <div className="mt-12 grid gap-12 md:grid-cols-[280px_1fr]">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
            className="mx-auto aspect-square w-48 overflow-hidden rounded-2xl border border-border bg-surface-muted md:mx-0 md:w-full"
          >
            <Image
              src={site.avatar}
              alt={`Photo de ${site.name}`}
              width={400}
              height={400}
              className="h-full w-full object-cover"
              priority={false}
            />
          </motion.div>

          <div>
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="mb-4 text-base leading-relaxed text-foreground/90"
              >
                {p}
              </motion.p>
            ))}

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {about.qualities.map((q, i) => (
                <motion.li
                  key={q}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-center gap-2 text-sm text-foreground/90"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {q}
                </motion.li>
              ))}
            </ul>

            <p className="mt-6 font-mono text-xs text-muted">{site.university}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
