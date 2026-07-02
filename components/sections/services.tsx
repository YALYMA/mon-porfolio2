"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Gauge,
  Layers,
  Rocket,
  Search,
  Smartphone,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { GithubIcon } from "@/components/shared/brand-icons";
import { services } from "@/lib/data";

const ICONS = [Code2, Layers, GithubIcon, Smartphone, Gauge, Search, Rocket, Database];

export function Services() {
  return (
    <section id="services" className="px-6 py-24 md:py-32 bg-surface-muted/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow="Services"
          title="Sur quoi je peux intervenir"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
              >
                <Card className="h-full card-hover-glow hover:border-primary/40">
                  <CardHeader>
                    <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                    <CardTitle className="mt-2 text-base">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
