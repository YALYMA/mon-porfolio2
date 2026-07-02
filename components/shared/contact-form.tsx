"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sendContactMessage, type ContactState } from "@/app/actions";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          name="name"
          label="Nom complet"
          error={state.errors?.name}
          autoComplete="name"
        />
        <Field
          id="email"
          name="email"
          type="email"
          label="Adresse email"
          error={state.errors?.email}
          autoComplete="email"
        />
      </div>

      <Field id="subject" name="subject" label="Objet" error={state.errors?.subject} />

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={!!state.errors?.message}
          aria-describedby={state.errors?.message ? "message-error" : undefined}
          className="w-full rounded-md border border-border bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
        />
        {state.errors?.message && (
          <p id="message-error" className="mt-1 text-xs text-red-500">
            {state.errors.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" />
        {pending ? "Envoi en cours…" : "Envoyer le message"}
      </Button>

      {state.status !== "idle" && state.message && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className={`flex items-center gap-2 rounded-md border p-3 text-sm ${
            state.status === "success"
              ? "border-success/30 bg-success/10 text-success"
              : "border-red-500/30 bg-red-500/10 text-red-500"
          }`}
        >
          {state.status === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          {state.message}
        </motion.div>
      )}
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  error,
  autoComplete,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full rounded-md border border-border bg-surface px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary"
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
