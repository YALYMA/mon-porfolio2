"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { whyMe } from "@/lib/data";

export function WhyMe() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow="Pourquoi moi"
          title="Pourquoi travailler avec moi ?"
          align="center"
        />

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {whyMe.map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground/90 hover:border-primary/40 transition-colors"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
