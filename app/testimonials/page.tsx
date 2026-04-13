import type { Metadata } from "next";
import { Star, Quote } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { CtaSection } from "@/components/sections/cta-section";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata, reviewsJsonLd } from "@/lib/seo";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = buildMetadata({
  title: "Patient Reviews & Success Stories",
  description:
    "Read real patient reviews of Dr. Neeharika Goyal at Svastam Skin & Hair Clinic, Ashok Vihar — consistently rated 5 stars on Google.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <JsonLd
        data={reviewsJsonLd(
          testimonials.map((t) => ({ author: t.author, rating: t.rating, body: t.body }))
        )}
      />
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 bg-gradient-to-br from-[color:var(--color-primary-50)] via-[color:var(--color-cream)] to-[color:var(--color-rose-50)]">
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="gold-line" /> Patient Stories
            </p>
            <h1 className="mb-6">
              Words that mean<br />
              <em className="not-italic text-[color:var(--color-primary-500)]">the most.</em>
            </h1>
            <p className="text-lg text-[color:var(--color-graphite)] leading-relaxed">
              Real reviews from real patients. No paid testimonials, no edited words —
              just honest reflections from the people Dr. Neeharika has cared for over the years.
            </p>
          </div>
        </Container>
      </section>

      <Section className="bg-[color:var(--color-cream)]">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08}>
              <div className="relative h-full rounded-[var(--radius-xl)] bg-white p-7 border border-[color:var(--color-stone-dark)] shadow-[var(--shadow-soft)]">
                <Quote className="absolute top-5 right-5 h-8 w-8 text-[color:var(--color-gold-200)]" />
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-[color:var(--color-gold-500)] text-[color:var(--color-gold-500)]" />
                  ))}
                </div>
                <p className="text-sm text-[color:var(--color-charcoal)] leading-relaxed mb-6">
                  &ldquo;{t.body}&rdquo;
                </p>
                <div className="mt-auto pt-4 border-t border-[color:var(--color-stone-dark)]">
                  <p className="font-medium text-[color:var(--color-charcoal)]">{t.author}</p>
                  <p className="text-xs text-[color:var(--color-graphite)] mt-0.5">
                    {t.treatment ? `${t.treatment} · ` : ""}{t.city}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
