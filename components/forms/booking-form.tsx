"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField, Input, Select, Textarea } from "@/components/ui/input";
import { leadSchema, PROCEDURE_OPTIONS, type LeadInput } from "@/lib/schemas";

interface Props {
  defaultProcedure?: (typeof PROCEDURE_OPTIONS)[number];
  source?: string;
}

export function BookingForm({ defaultProcedure = "General Consultation", source = "website" }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { procedure: defaultProcedure, source },
  });

  async function onSubmit(data: LeadInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Something went wrong");
      }
      setSubmitted(true);
      reset();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (submitted) {
    return (
      <div className="rounded-[var(--radius-xl)] bg-[color:var(--color-primary-50)] border border-[color:var(--color-primary-200)] p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--color-primary-500)] text-white">
          <Check className="h-6 w-6" />
        </div>
        <h3 className="mb-2">Thank you!</h3>
        <p className="text-[color:var(--color-graphite)] max-w-md mx-auto">
          We&apos;ve received your request. A member of our clinic team will reach out within a few hours to confirm your consultation.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-medium text-[color:var(--color-primary-500)] link-underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="Full name" required error={errors.name?.message}>
          <Input type="text" placeholder="Your name" {...register("name")} />
        </FormField>
        <FormField label="Phone number" required error={errors.phone?.message}>
          <Input type="tel" placeholder="+91 98765 43210" {...register("phone")} />
        </FormField>
      </div>

      <FormField label="Email (optional)" error={errors.email?.message}>
        <Input type="email" placeholder="you@example.com" {...register("email")} />
      </FormField>

      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="Treatment interest" required error={errors.procedure?.message}>
          <Select {...register("procedure")}>
            {PROCEDURE_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField label="Preferred date (optional)" error={errors.preferredDate?.message}>
          <Input type="date" {...register("preferredDate")} />
        </FormField>
      </div>

      <FormField label="Anything we should know? (optional)" error={errors.message?.message}>
        <Textarea placeholder="Tell us briefly about your concern or any questions" {...register("message")} />
      </FormField>

      <input type="hidden" {...register("source")} />

      {serverError && (
        <p className="rounded-md bg-[color:var(--color-rose-50)] border border-[color:var(--color-rose-300)] px-4 py-3 text-sm text-[color:var(--color-rose-800)]">
          {serverError}
        </p>
      )}

      <div className="pt-2">
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full md:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            "Request Consultation"
          )}
        </Button>
        <p className="mt-4 text-xs text-[color:var(--color-graphite)]">
          By submitting, you agree to be contacted by the clinic regarding your request. We never share your details.
        </p>
      </div>
    </form>
  );
}
