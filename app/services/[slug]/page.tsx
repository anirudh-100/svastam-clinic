import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, Clock, Calendar, ArrowLeft } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { BookingForm } from "@/components/forms/booking-form";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata, serviceJsonLd, faqJsonLd } from "@/lib/seo";
import { services, getServiceBySlug } from "@/data/services";
import { PROCEDURE_OPTIONS } from "@/lib/schemas";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.name} in Ashok Vihar, New Delhi`,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

function mapProcedureName(name: string): (typeof PROCEDURE_OPTIONS)[number] {
  const match = PROCEDURE_OPTIONS.find(
    (p) => p.toLowerCase() === name.toLowerCase() || name.toLowerCase().includes(p.toLowerCase())
  );
  return match ?? "General Consultation";
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: service.name,
          description: service.summary,
          slug: service.slug,
        })}
      />
      <JsonLd data={faqJsonLd(service.faqs)} />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden bg-gradient-to-br from-[color:var(--color-primary-50)] via-[color:var(--color-cream)] to-[color:var(--color-rose-50)]">
        <div className="absolute right-[-10%] top-[10%] h-[400px] w-[400px] rounded-full bg-[color:var(--color-gold-200)] opacity-30 blur-3xl" aria-hidden />
        <Container>
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm text-[color:var(--color-graphite)] hover:text-[color:var(--color-primary-500)] mb-8">
            <ArrowLeft className="h-4 w-4" /> Back to services
          </Link>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--color-primary-500)] text-white mb-6 shadow-[var(--shadow-soft)]">
                <Icon className="h-6 w-6" />
              </div>
              <p className="eyebrow mb-4 flex items-center gap-3">
                <span className="gold-line" /> {service.hero.eyebrow}
              </p>
              <h1 className="mb-6 text-balance">{service.hero.headline}</h1>
              <p className="text-lg text-[color:var(--color-graphite)] leading-relaxed max-w-xl">
                {service.hero.body}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="#booking" variant="primary" size="lg">
                  Book this treatment
                </ButtonLink>
                <ButtonLink href="/about" variant="outline" size="lg">
                  About Dr. Neeharika
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-2xl)] shadow-[var(--shadow-deep)] mb-6">
                <Image
                  src={service.image}
                  alt={`${service.name} at Svastam Clinic`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
              <div className="rounded-[var(--radius-2xl)] bg-white p-8 shadow-[var(--shadow-soft)] border border-[color:var(--color-stone-dark)]">
                <h3 className="font-serif text-xl mb-5">At a glance</h3>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Clock className="h-4 w-4 mt-0.5 text-[color:var(--color-primary-500)] shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wide text-[color:var(--color-graphite)]">Downtime</p>
                      <p className="font-medium">{service.downtime}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Calendar className="h-4 w-4 mt-0.5 text-[color:var(--color-primary-500)] shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wide text-[color:var(--color-graphite)]">Sessions</p>
                      <p className="font-medium">{service.sessions}</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-6 pt-6 border-t border-[color:var(--color-stone-dark)]">
                  <p className="text-xs uppercase tracking-wide text-[color:var(--color-graphite)] mb-3">
                    Highlights
                  </p>
                  <ul className="space-y-2">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 mt-0.5 text-[color:var(--color-primary-500)] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <Section className="bg-white" eyebrow="The Process" heading="How this treatment works">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {service.howItWorks.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.08}>
              <div className="relative h-full rounded-[var(--radius-xl)] border border-[color:var(--color-stone-dark)] bg-[color:var(--color-cream)] p-6">
                <p className="font-serif text-4xl text-[color:var(--color-gold-500)] opacity-70 mb-3">{step.step}</p>
                <h3 className="font-serif text-xl mb-3">{step.title}</h3>
                <p className="text-sm text-[color:var(--color-graphite)] leading-relaxed">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Ideal for */}
      <Section className="bg-[color:var(--color-stone)]" eyebrow="Is this for you?" heading="Ideal for">
        <div className="grid gap-3 md:grid-cols-2 max-w-3xl">
          {service.idealFor.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-xl bg-white px-5 py-4">
              <Check className="h-4 w-4 text-[color:var(--color-primary-500)] shrink-0" />
              <span className="text-sm text-[color:var(--color-charcoal)]">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Booking section */}
      <Section className="bg-white" id="booking" eyebrow="Ready to start" heading={`Book your ${service.name.toLowerCase()}`}>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[color:var(--color-graphite)] leading-relaxed mb-6">
              Your consultation is a real conversation — Dr. Neeharika will assess your skin, discuss
              your goals, and design a personalised plan. The ₹1,500 fee includes a free AI skin
              assessment and glow peel session.
            </p>
            <ul className="space-y-3 text-sm text-[color:var(--color-charcoal)]">
              <li className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5 text-[color:var(--color-primary-500)]" /> One-on-one consultation with Dr. Neeharika</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5 text-[color:var(--color-primary-500)]" /> FREE AI skin assessment</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5 text-[color:var(--color-primary-500)]" /> FREE glow peel session</li>
              <li className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5 text-[color:var(--color-primary-500)]" /> No-cost EMI available</li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-[var(--radius-2xl)] border border-[color:var(--color-stone-dark)] bg-[color:var(--color-cream)] p-6 md:p-8">
              <BookingForm
                defaultProcedure={mapProcedureName(service.name)}
                source={`service:${service.slug}`}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* FAQs */}
      <Section className="bg-[color:var(--color-cream)]" eyebrow="Questions" heading="Frequently asked">
        <div className="max-w-3xl">
          <Accordion items={service.faqs} />
        </div>
      </Section>

      {/* Related services */}
      <Section className="bg-white" eyebrow="You may also like" heading="Related treatments">
        <div className="grid gap-6 md:grid-cols-3">
          {related.map((r) => {
            const RIcon = r.icon;
            return (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="group block rounded-[var(--radius-xl)] border border-[color:var(--color-stone-dark)] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[color:var(--color-primary-300)] hover:shadow-[var(--shadow-lift)]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--color-primary-50)] text-[color:var(--color-primary-500)]">
                    <RIcon className="h-4 w-4" />
                  </div>
                  <h3 className="font-serif text-xl">{r.name}</h3>
                </div>
                <p className="text-sm text-[color:var(--color-graphite)] line-clamp-2 mb-4">{r.summary}</p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[color:var(--color-primary-500)]">
                  Learn more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
