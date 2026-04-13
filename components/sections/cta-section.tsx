import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { clinic } from "@/lib/clinic";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[color:var(--color-primary-700)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--color-primary-600)] via-[color:var(--color-primary-700)] to-[color:var(--color-primary-900)]" />
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[color:var(--color-gold-500)] opacity-10 blur-3xl" />
        <div className="absolute -right-20 -bottom-20 h-96 w-96 rounded-full bg-[color:var(--color-rose-400)] opacity-10 blur-3xl" />
      </div>
      <Container>
        <div className="mx-auto max-w-3xl text-center text-white">
          <p className="eyebrow text-[color:var(--color-gold-400)] mb-5 flex items-center justify-center gap-3">
            <span className="inline-block h-px w-10 bg-[color:var(--color-gold-400)]" />
            Your journey starts here
            <span className="inline-block h-px w-10 bg-[color:var(--color-gold-400)]" />
          </p>
          <h2 className="text-white mb-5">
            Ready to meet your skin&apos;s best version?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Book a one-on-one consultation with Dr. Neeharika for ₹1,500. Includes a free AI
            skin assessment and glow peel session — no pressure, no upsells.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact" variant="gold" size="lg">
              Book Consultation
            </ButtonLink>
            <ButtonLink
              href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(clinic.whatsappMessage)}`}
              variant="outline"
              size="lg"
              target="_blank"
              className="border-white/40 text-white hover:bg-white hover:text-[color:var(--color-primary-700)]"
            >
              WhatsApp Us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
