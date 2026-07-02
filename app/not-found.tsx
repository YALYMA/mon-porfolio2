import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="code-eyebrow">{"// 404"}</p>
      <h1 className="mt-4 text-6xl font-semibold tracking-tight sm:text-8xl">
        Page introuvable
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Cette route n&apos;existe pas — comme un endpoint jamais implémenté. Retournez à l&apos;accueil pour continuer votre visite.
      </p>
      <Link href="/" className="mt-8">
        <Button size="lg">Retour à l&apos;accueil</Button>
      </Link>
    </section>
  );
}
