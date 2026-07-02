import { Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { certifications } from "@/lib/data";

export function Certifications() {
  return (
    <section id="certifications" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="08" eyebrow="Certifications" title="Formations complémentaires" />

        {certifications.length === 0 ? (
          <Card className="mt-12 border-dashed">
            <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
              <Award className="h-8 w-8 text-muted" aria-hidden="true" />
              <p className="text-sm text-muted max-w-sm">
                De nouvelles certifications seront ajoutées ici au fur et à mesure de ma formation continue.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <Card key={cert.title}>
                <CardContent className="p-5">
                  <Award className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-3 font-semibold">{cert.title}</h3>
                  <p className="text-sm text-muted">{cert.issuer} — {cert.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
