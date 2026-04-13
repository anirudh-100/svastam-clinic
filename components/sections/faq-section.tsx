import { Accordion } from "@/components/ui/accordion";
import { Section } from "@/components/ui/container";
import { Faq } from "@/data/faqs";

export function FaqSection({ faqs, eyebrow = "Questions", heading = "Frequently Asked" }: {
  faqs: Faq[];
  eyebrow?: string;
  heading?: string;
}) {
  return (
    <Section
      className="bg-[color:var(--color-cream)]"
      eyebrow={eyebrow}
      heading={heading}
      subheading="Can't find what you're looking for? Call us or send a WhatsApp — we respond personally."
    >
      <div className="max-w-3xl">
        <Accordion items={faqs} />
      </div>
    </Section>
  );
}
