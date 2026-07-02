"use server";

import { z } from "zod";
import { Resend } from "resend";
import { site } from "@/lib/data";

const contactSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
  email: z.string().email("Adresse email invalide."),
  subject: z.string().min(3, "L'objet doit contenir au moins 3 caractères."),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères."),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof z.infer<typeof contactSchema>, string>>;
};

export async function sendContactMessage(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof z.infer<typeof contactSchema>;
      errors[key] = issue.message;
    }
    return { status: "error", errors, message: "Merci de corriger les champs indiqués." };
  }

  const { name, email, subject, message } = parsed.data;

  try {
    if (!process.env.RESEND_API_KEY) {
      // En l'absence de clé API configurée (environnement de démo), on n'échoue pas silencieusement.
      console.warn("RESEND_API_KEY manquante — email non envoyé.");
      return {
        status: "error",
        message: "Le service d'envoi n'est pas encore configuré. Réessayez plus tard.",
      };
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: `Portfolio <onboarding@resend.dev>`,
      to: site.email,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `Nom: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return { status: "success", message: "Votre message a bien été envoyé. Je vous réponds rapidement." };
  } catch (error) {
    console.error("Erreur envoi email:", error);
    return { status: "error", message: "Une erreur est survenue. Merci de réessayer." };
  }
}
