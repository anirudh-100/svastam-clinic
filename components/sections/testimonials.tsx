"use client";
import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { Section } from "@/components/ui/container";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <Section
      className="bg-gradient-to-br from-[color:var(--color-primary-50)] via-[color:var(--color-cream)] to-[color:var(--color-rose-50)]"
      eyebrow="Patient Stories"
      heading="Trusted by over 15,000 patients"
      subheading="Real reviews from Google. We have no marketing agencies — just patients who became friends."
    >
      <div className="relative max-w-3xl mx-auto">
        <Quote className="absolute -top-6 -left-4 h-20 w-20 text-[color:var(--color-gold-200)] -z-10" />
        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="rounded-[var(--radius-2xl)] bg-white p-8 md:p-12 shadow-[var(--shadow-soft)]"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[color:var(--color-gold-500)] text-[color:var(--color-gold-500)]" />
                ))}
              </div>
              <blockquote className="font-serif text-xl md:text-2xl leading-relaxed text-[color:var(--color-charcoal)] max-w-none">
                &ldquo;{current.body}&rdquo;
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--color-primary-100)] text-[color:var(--color-primary-700)] font-serif text-lg">
                  {current.author.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-[color:var(--color-charcoal)]">{current.author}</p>
                  <p className="text-xs text-[color:var(--color-graphite)]">
                    {current.treatment ? `${current.treatment} · ` : ""}{current.city}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-1.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-[color:var(--color-primary-500)]"
                    : "w-1.5 bg-[color:var(--color-stone-dark)] hover:bg-[color:var(--color-primary-300)]"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={prev}
              aria-label="Previous"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--color-stone-dark)] bg-white hover:border-[color:var(--color-primary-500)] hover:text-[color:var(--color-primary-500)] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--color-stone-dark)] bg-white hover:border-[color:var(--color-primary-500)] hover:text-[color:var(--color-primary-500)] transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
