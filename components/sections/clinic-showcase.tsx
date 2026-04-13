import Image from "next/image";
import { MapPin, Clock, ShieldCheck, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";

const features = [
  { icon: ShieldCheck, text: "US FDA-approved technology" },
  { icon: HeartHandshake, text: "Unhurried, personal consultations" },
  { icon: Clock, text: "No-cost EMI & cashless options" },
];

export function ClinicShowcaseSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28 bg-white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Image collage */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative">
              <Reveal>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-2xl)] shadow-[var(--shadow-deep)]">
                  <Image
                    src="/images/clinic/interior-01.webp"
                    alt="Inside Svastam Skin & Hair Clinic, Ashok Vihar"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              {/* Floating secondary image */}
              <Reveal delay={0.15}>
                <div className="absolute -bottom-10 -right-6 md:-right-12 w-40 md:w-52 aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-deep)] border-4 border-[color:var(--color-cream)]">
                  <Image
                    src="/images/doctor/Dr-Neeharika-Goyal-6.webp"
                    alt="Dr. Neeharika Goyal"
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              {/* Decorative gold frame */}
              <div
                className="absolute -top-5 -left-5 h-24 w-24 border-t-2 border-l-2 border-[color:var(--color-gold-500)] rounded-tl-[var(--radius-2xl)] -z-10"
                aria-hidden
              />
            </div>
          </div>

          {/* Text content */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow mb-4 flex items-center gap-3">
                <span className="gold-line" /> Inside the Clinic
              </p>
              <h2 className="mb-6 max-w-[18ch]">
                A space designed<br />
                <em className="not-italic text-[color:var(--color-primary-500)]">to feel like home.</em>
              </h2>
              <p className="text-[color:var(--color-graphite)] leading-relaxed mb-5 max-w-xl">
                Svastam isn&apos;t a chain clinic. It&apos;s a personally-curated space in the heart of
                Ashok Vihar, built around the idea that premium dermatology should feel quiet,
                calm and unhurried — never rushed, never transactional.
              </p>
              <p className="text-[color:var(--color-graphite)] leading-relaxed mb-8 max-w-xl">
                Every device you see is US FDA-approved. Every procedure is performed personally
                by Dr. Neeharika. Every visit is the kind you would want for your own family.
              </p>

              <ul className="space-y-3 mb-8">
                {features.map((f) => {
                  const Icon = f.icon;
                  return (
                    <li key={f.text} className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-primary-50)] text-[color:var(--color-primary-500)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm text-[color:var(--color-charcoal)]">{f.text}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-start gap-3 rounded-[var(--radius-xl)] bg-[color:var(--color-stone)] p-5">
                <MapPin className="h-5 w-5 mt-0.5 text-[color:var(--color-gold-600)] shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-[color:var(--color-graphite)] mb-1">
                    Visit us
                  </p>
                  <p className="text-sm font-medium text-[color:var(--color-charcoal)]">
                    {clinic.address.full}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-4">
                <ButtonLink href="/contact" variant="primary" size="md">
                  Get directions
                </ButtonLink>
                <ButtonLink
                  href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(clinic.whatsappMessage)}`}
                  variant="outline"
                  size="md"
                  target="_blank"
                >
                  Chat on WhatsApp
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
