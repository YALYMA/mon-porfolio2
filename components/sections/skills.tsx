"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SectionHeading } from "@/components/shared/section-heading";
import { skills } from "@/lib/data";

const GROUPS = [
  { key: "frontend", title: "Front-end", items: skills.frontend },
  { key: "backend", title: "Back-end", items: skills.backend },
  { key: "tools", title: "Outils", items: skills.tools },
] as const;

export function Skills() {
  return (
    <section id="competences" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Compétences"
          title="Ma stack technique"
          description="Un socle front-end moderne, un back-end pragmatique, et les outils qui font gagner du temps en équipe."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {GROUPS.map((group, gi) => (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="font-mono text-base">{group.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  {group.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-sm text-foreground/90">{skill.name}</span>
                        <span className="font-mono text-xs text-muted">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} label={skill.name} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
