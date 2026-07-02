import { Progress } from "@/components/ui/progress";
import { SectionHeading } from "@/components/shared/section-heading";
import { languages } from "@/lib/data";

export function Languages() {
  return (
    <section id="langues" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading index="10" eyebrow="Langues" title="Langues parlées" />

        <div className="mt-12 space-y-6">
          {languages.map((lang) => (
            <div key={lang.name}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium">{lang.name}</span>
                <span className="font-mono text-xs text-muted">{lang.level}%</span>
              </div>
              <Progress value={lang.level} label={lang.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
