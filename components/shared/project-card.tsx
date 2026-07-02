"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/shared/brand-icons";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const detailId = `project-detail-${project.slug}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <Card className={cn("overflow-hidden card-hover-glow", project.featured && "border-primary/40")}>
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ouvrir la démo de ${project.title}`}
            className="group relative block aspect-video w-full overflow-hidden bg-surface-muted"
          >
            <Image
              src={project.image}
              alt={`Aperçu du projet ${project.title}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/50 group-hover:opacity-100">
              <span className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-[#14151a] shadow-lg">
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Voir la démo
              </span>
            </div>
          </a>
        ) : (
          <div className="relative aspect-video w-full bg-surface-muted">
            <Image
              src={project.image}
              alt={`Aperçu du projet ${project.title}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        )}

        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              {project.featured && (
                <Badge variant="accent" className="mb-2">
                  Projet principal
                </Badge>
              )}
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-foreground/90">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <Button size="sm">
                  <ExternalLink className="h-3.5 w-3.5" />
                  Démo
                </Button>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Button size="sm" variant="outline">
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </Button>
              </a>
            )}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={detailId}
              className="ml-auto inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
            >
              {open ? "Réduire" : "Détails du projet"}
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
                aria-hidden="true"
              />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={detailId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
                  <DetailBlock title="Problème résolu" text={project.problem} />
                  <DetailBlock title="Architecture" text={project.architecture} />
                  <DetailList title="Fonctionnalités" items={project.features} />
                  <DetailList title="Compétences développées" items={project.skillsGained} />
                  <DetailBlock title="Difficultés rencontrées" text={project.challenges} />
                  <DetailBlock title="Solutions apportées" text={project.solutions} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </motion.div>
  );
}

function DetailBlock({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <p className="code-eyebrow">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">{text}</p>
    </div>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="code-eyebrow">{title}</p>
      <ul className="mt-1.5 space-y-1">
        {items.map((item) => (
          <li key={item} className="text-sm leading-relaxed text-foreground/90">
            · {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
