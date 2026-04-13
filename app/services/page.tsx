import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ServicesGrid } from "@/components/sections/services-grid";
import { CtaSection } from "@/components/sections/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Dermatology & Aesthetic Services",
  description:
    "Explore our complete range of dermatology, laser and aesthetic services at Svastam Skin & Hair Clinic, New Delhi — personally performed by Dr. Neeharika Goyal.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 bg-gradient-to-br from-[color:var(--color-primary-50)] via-[color:var(--color-cream)] to-[color:var(--color-rose-50)]">
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="gold-line" /> Our Services
            </p>
            <h1 className="mb-6">
              Dermatology for every<br />
              <em className="not-italic text-[color:var(--color-primary-500)]">skin story.</em>
            </h1>
            <p className="text-lg text-[color:var(--color-graphite)] leading-relaxed">
              From medical dermatology and laser procedures to aesthetic medicine and hair restoration —
              every treatment at Svastam is designed personally by Dr. Neeharika Goyal, rooted in evidence
              and delivered with warmth.
            </p>
          </div>
        </Container>
      </section>

      <ServicesGrid showAll />
      <CtaSection />
    </>
  );
}
