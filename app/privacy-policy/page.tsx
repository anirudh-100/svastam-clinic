import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/seo";
import { clinic } from "@/lib/clinic";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for Svastam Skin & Hair Clinic.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-24 bg-[color:var(--color-cream)]">
      <Container>
        <div className="max-w-3xl prose-svastam">
          <p className="eyebrow mb-5">Legal</p>
          <h1 className="mb-8">Privacy Policy</h1>
          <div className="space-y-5 text-[color:var(--color-graphite)] leading-relaxed">
            <p>
              {clinic.legalName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is committed to
              protecting the privacy of our patients and website visitors. This policy explains how we
              collect, use and safeguard your information.
            </p>
            <h2 className="font-serif text-2xl mt-8">Information we collect</h2>
            <p>
              When you book a consultation or contact us, we collect your name, phone number, email
              (optional), procedure interest, and any details you share in your message. We may also
              log basic technical information like your IP address and browser type.
            </p>
            <h2 className="font-serif text-2xl mt-8">How we use it</h2>
            <p>
              Your information is used solely to respond to your enquiry, coordinate your appointment,
              and provide medical care. We never sell, rent or share your personal information with
              third parties for marketing purposes.
            </p>
            <h2 className="font-serif text-2xl mt-8">Medical records</h2>
            <p>
              Any medical records created during consultations are maintained confidentially in line
              with applicable Indian medical council guidelines.
            </p>
            <h2 className="font-serif text-2xl mt-8">Your rights</h2>
            <p>
              You may request a copy of the information we hold about you, or ask us to correct or
              delete it, by emailing {clinic.email}.
            </p>
            <h2 className="font-serif text-2xl mt-8">Contact</h2>
            <p>
              Questions about this policy? Reach us at {clinic.email} or {clinic.phone}.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
