import type { Metadata } from "next";
import Image from "next/image";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { buildMetadata } from "@/lib/seo";
import { galleryItems, resultsItems, treatmentItems } from "@/data/gallery";

export const metadata: Metadata = buildMetadata({
  title: "Gallery — Real Patient Results",
  description:
    "Real dermatology results and in-clinic moments from Svastam Skin & Hair Clinic — skin, hair and aesthetic transformations by Dr. Neeharika Goyal.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 bg-gradient-to-br from-[color:var(--color-primary-50)] via-[color:var(--color-cream)] to-[color:var(--color-rose-50)]">
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="gold-line" /> Our Gallery
            </p>
            <h1 className="mb-6">
              Transformations &<br />
              <em className="not-italic text-[color:var(--color-primary-500)]">moments of care.</em>
            </h1>
            <p className="text-lg text-[color:var(--color-graphite)] leading-relaxed">
              A curated selection of real patient results and in-clinic moments. Every outcome you
              see was delivered personally by Dr. Neeharika Goyal, with the written consent of the
              patients who chose to share their journey.
            </p>
          </div>
        </Container>
      </section>

      {/* Results — portrait orientation */}
      <Section
        className="bg-[color:var(--color-cream)]"
        eyebrow="Real Patients"
        heading="Patient transformations"
        subheading="From acne and pigmentation to anti-aging and laser — outcomes that speak for themselves."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {resultsItems.map((item, i) => (
            <Reveal key={item.src} delay={(i % 4) * 0.06}>
              <figure className="group relative overflow-hidden rounded-[var(--radius-xl)] bg-[color:var(--color-stone)] shadow-[var(--shadow-soft)]">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                </div>
                {item.caption && (
                  <figcaption className="absolute bottom-0 inset-x-0 p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-gold-300)] mb-1">
                      Result
                    </p>
                    <p className="font-serif text-lg text-white leading-tight">{item.caption}</p>
                  </figcaption>
                )}
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Treatment gallery — landscape */}
      <Section
        className="bg-white"
        eyebrow="In the Clinic"
        heading="Treatments in progress"
        subheading="A glimpse behind the scenes — medical-grade dermatology performed with care, precision and US FDA-approved technology."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {treatmentItems.map((item, i) => (
            <Reveal key={item.src} delay={(i % 3) * 0.08}>
              <figure className="group relative overflow-hidden rounded-[var(--radius-xl)] bg-[color:var(--color-stone)] shadow-[var(--shadow-soft)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent opacity-90" />
                </div>
                {item.caption && (
                  <figcaption className="absolute bottom-0 inset-x-0 p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-gold-300)] mb-1">
                      Svastam Clinic
                    </p>
                    <p className="font-serif text-lg text-white leading-tight">{item.caption}</p>
                  </figcaption>
                )}
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-[color:var(--color-graphite)] max-w-xl mx-auto">
          All images shown with patient consent. Results depend on individual factors and cannot be guaranteed.
          Please consult Dr. Neeharika for a personalised assessment.
        </p>
      </Section>

      <CtaSection />
    </>
  );
}
