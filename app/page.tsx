import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { StatsSection } from "@/components/sections/stats";
import { DoctorIntroSection } from "@/components/sections/doctor-intro";
import { ServicesGrid } from "@/components/sections/services-grid";
import { ResultsGallerySection } from "@/components/sections/results-gallery";
import { ClinicShowcaseSection } from "@/components/sections/clinic-showcase";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata, faqJsonLd, reviewsJsonLd } from "@/lib/seo";
import { generalFaqs } from "@/data/faqs";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = buildMetadata({
  title: "Dr. Neeharika Goyal — Dermatologist, Ashok Vihar, New Delhi",
  description:
    "Premium dermatology, aesthetic and laser skincare at Svastam Skin & Hair Clinic. 20+ years of experience by Dr. Neeharika Goyal. Book your ₹1,500 consultation.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(generalFaqs.slice(0, 6).map((f) => ({ q: f.q, a: f.a })))} />
      <JsonLd
        data={reviewsJsonLd(
          testimonials.map((t) => ({ author: t.author, rating: t.rating, body: t.body }))
        )}
      />
      <Hero />
      <TrustBar />
      <StatsSection />
      <DoctorIntroSection />
      <ServicesGrid limit={6} />
      <ResultsGallerySection />
      <ClinicShowcaseSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <FaqSection faqs={generalFaqs.slice(0, 6)} />
      <CtaSection />
    </>
  );
}
