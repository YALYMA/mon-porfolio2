import { Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactForm } from "@/components/shared/contact-form";
import { GithubIcon } from "@/components/shared/brand-icons";
import { site } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="px-6 py-24 md:py-32 bg-surface-muted/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="11"
          eyebrow="Contact"
          title="Discutons de votre projet"
          description="Une question, une opportunité, un poste à pourvoir ? N'hésitez pas à me contacter."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <ContactItem icon={Mail} label="Email" value={site.email} href={`mailto:${site.email}`} />
            <ContactItem icon={Phone} label="Téléphone" value={site.phone} href={`tel:${site.phone}`} />
            <ContactItem icon={GithubIcon} label="GitHub" value="@YALYMA" href={site.github} external />
            <ContactItem icon={MapPin} label="Localisation" value={site.location} />
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-accent">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </div>
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="text-sm font-medium text-foreground/90">{value}</p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="block hover:opacity-80 transition-opacity"
    >
      {content}
    </a>
  );
}
