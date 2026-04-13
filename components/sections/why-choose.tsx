import { Check } from "lucide-react";
import { whyChooseUs } from "@/lib/clinic";
import { Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function WhyChooseSection() {
  return (
    <Section
      className="bg-white"
      eyebrow="Why Svastam"
      heading="Dermatology as it should be"
      subheading="Every decision in our clinic — from the technology we use to the time we spend with you — is shaped by one question: what would we want for our own family?"
    >
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {whyChooseUs.map((item, i) => (
          <Reveal key={item.title} delay={(i % 3) * 0.08}>
            <div className="group relative rounded-[var(--radius-xl)] border border-[color:var(--color-stone-dark)] p-7 transition-all duration-500 hover:border-[color:var(--color-primary-300)] hover:shadow-[var(--shadow-lift)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--color-gold-100)] text-[color:var(--color-gold-700)] mb-5">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl mb-3">{item.title}</h3>
              <p className="text-sm text-[color:var(--color-graphite)] leading-relaxed">
                {item.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
