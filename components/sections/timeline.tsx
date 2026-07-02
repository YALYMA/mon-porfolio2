"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { timeline } from "@/lib/data";

export function Timeline() {
  return (
    <section id="parcours" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="04" eyebrow="Parcours" title="Mon chemin jusqu'ici" />

        <ol className="mt-14 relative border-l border-border pl-8">
          {timeline.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="mb-10 last:mb-0"
            >
              <span className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-background bg-primary" />
              <p className="code-eyebrow">{item.period || "—"}</p>
              <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted leading-relaxed">{item.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
