import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { BookingForm } from "@/components/forms/booking-form";
import { buildMetadata } from "@/lib/seo";
import { clinic } from "@/lib/clinic";

export const metadata: Metadata = buildMetadata({
  title: "Contact & Book a Consultation",
  description:
    "Visit Svastam Skin & Hair Clinic in Ashok Vihar, New Delhi. Book your ₹1,500 dermatology consultation with Dr. Neeharika Goyal.",
  path: "/contact",
});

export default function ContactPage() {
  const mapQuery = encodeURIComponent(clinic.address.full);
  const mapEmbedSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <>
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 bg-gradient-to-br from-[color:var(--color-primary-50)] via-[color:var(--color-cream)] to-[color:var(--color-rose-50)]">
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="gold-line" /> Get in touch
            </p>
            <h1 className="mb-6">
              Ready to meet<br />
              <em className="not-italic text-[color:var(--color-primary-500)]">Dr. Neeharika?</em>
            </h1>
            <p className="text-lg text-[color:var(--color-graphite)] leading-relaxed">
              Book your consultation below, or reach us directly on WhatsApp or phone.
              We respond personally — no call centres, no automated replies.
            </p>
          </div>
        </Container>
      </section>

      <Section className="bg-[color:var(--color-cream)]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Booking form */}
          <div className="lg:col-span-7">
            <div className="rounded-[var(--radius-2xl)] bg-white p-6 md:p-10 shadow-[var(--shadow-soft)] border border-[color:var(--color-stone-dark)]">
              <h2 className="mb-3">Book a consultation</h2>
              <p className="text-[color:var(--color-graphite)] mb-8">
                ₹1,500 consultation fee · includes a free AI skin assessment and glow peel session.
              </p>
              <BookingForm source="contact-page" />
            </div>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[var(--radius-2xl)] bg-[color:var(--color-primary-700)] p-8 text-white overflow-hidden relative">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[color:var(--color-gold-500)] opacity-10" />
              <h3 className="font-serif text-2xl mb-6 text-white">Visit the clinic</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-0.5 shrink-0 text-[color:var(--color-gold-400)]" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-white/60 mb-1">Address</p>
                    <p className="text-sm text-white leading-relaxed">{clinic.address.full}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 mt-0.5 shrink-0 text-[color:var(--color-gold-400)]" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-white/60 mb-1">Phone</p>
                    <a href={`tel:${clinic.phone.replace(/\s/g, "")}`} className="text-sm hover:underline">
                      {clinic.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 mt-0.5 shrink-0 text-[color:var(--color-gold-400)]" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-white/60 mb-1">WhatsApp</p>
                    <a
                      href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(clinic.whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:underline"
                    >
                      Message us instantly
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 mt-0.5 shrink-0 text-[color:var(--color-gold-400)]" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-white/60 mb-1">Email</p>
                    <a href={`mailto:${clinic.email}`} className="text-sm hover:underline break-all">
                      {clinic.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 mt-0.5 shrink-0 text-[color:var(--color-gold-400)]" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-white/60 mb-1">Hours</p>
                    {clinic.hours.map((h) => (
                      <p key={h.day} className="text-sm text-white">
                        <span className="text-white/60">{h.day}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-[var(--radius-2xl)] overflow-hidden border border-[color:var(--color-stone-dark)] bg-white">
              <div className="aspect-[4/3] w-full">
                <iframe
                  src={mapEmbedSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Svastam Skin & Hair Clinic — Google Maps"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
