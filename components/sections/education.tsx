import { GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="formation" className="px-6 py-24 md:py-32 bg-surface-muted/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="09" eyebrow="Formation" title="Mon parcours académique" />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {education.map((item) => (
            <Card key={item.degree}>
              <CardContent className="flex items-start gap-4 p-6">
                <GraduationCap className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">{item.degree}</h3>
                  {item.institution && (
                    <p className="text-sm text-muted mt-0.5">{item.institution}</p>
                  )}
                  {item.period && (
                    <p className="font-mono text-xs text-muted mt-1">{item.period}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
