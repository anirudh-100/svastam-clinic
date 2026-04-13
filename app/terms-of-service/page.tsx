import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/seo";
import { clinic } from "@/lib/clinic";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: "Terms of Service for Svastam Skin & Hair Clinic.",
  path: "/terms-of-service",
});

export default function TermsPage() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-24 bg-[color:var(--color-cream)]">
      <Container>
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">Legal</p>
          <h1 className="mb-8">Terms of Service</h1>
          <div className="space-y-5 text-[color:var(--color-graphite)] leading-relaxed">
            <p>
              These terms govern your use of the {clinic.name} website. By using this website you
              agree to these terms.
            </p>
            <h2 className="font-serif text-2xl mt-8">Medical disclaimer</h2>
            <p>
              Information on this website is provided for general informational purposes only and is
              not a substitute for professional medical advice, diagnosis or treatment. Always seek
              the advice of a qualified dermatologist with any questions about a medical condition.
            </p>
            <h2 className="font-serif text-2xl mt-8">Appointments</h2>
            <p>
              Consultation bookings are confirmed by our clinic team after you submit a request. The
              ₹1,500 consultation fee is payable at the clinic.
            </p>
            <h2 className="font-serif text-2xl mt-8">Intellectual property</h2>
            <p>
              All content on this website — including text, images, logos and design — is the
              property of {clinic.legalName} unless otherwise noted.
            </p>
            <h2 className="font-serif text-2xl mt-8">Contact</h2>
            <p>
              Questions? Reach us at {clinic.email} or {clinic.phone}.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
