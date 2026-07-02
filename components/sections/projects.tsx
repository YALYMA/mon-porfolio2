import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/shared/project-card";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projets" className="px-6 py-24 md:py-32 bg-surface-muted/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Projets"
          title="Ce que j'ai construit"
          description="Des projets réels, avec de vrais problèmes à résoudre — pas de simples exercices."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
