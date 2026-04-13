import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function ServicesGrid({ limit, showAll = false }: { limit?: number; showAll?: boolean }) {
  const items = limit ? services.slice(0, limit) : services;
  return (
    <Section
      className="bg-[color:var(--color-cream)]"
      eyebrow="Our Services"
      heading="Treatments crafted around you"
      subheading="From advanced laser and aesthetic medicine to medical dermatology — every protocol is designed personally by Dr. Neeharika for your skin, your goals, your timeline."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((service, i) => {
          const Icon = service.icon;
          return (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}>
              <Link
                href={`/services/${service.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[color:var(--color-stone-dark)] bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[color:var(--color-primary-300)] hover:shadow-[var(--shadow-lift)]"
              >
                {/* Image header */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[color:var(--color-stone)]">
                  <Image
                    src={service.image}
                    alt={`${service.name} at Svastam Clinic`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  {/* Icon badge */}
                  <div className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 backdrop-blur-sm text-[color:var(--color-primary-500)] shadow-[var(--shadow-soft)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  {/* Tagline */}
                  <p className="absolute bottom-4 left-5 text-[10px] tracking-[0.2em] uppercase text-[color:var(--color-gold-300)] font-medium">
                    {service.tagline}
                  </p>
                </div>

                {/* Text */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-serif text-xl leading-tight">{service.name}</h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[color:var(--color-graphite)] transition-all duration-300 group-hover:text-[color:var(--color-primary-500)] group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                  <p className="text-sm text-[color:var(--color-graphite)] leading-relaxed line-clamp-3">
                    {service.summary}
                  </p>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>

      {!showAll && (
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[color:var(--color-primary-500)] link-underline"
          >
            View all {services.length} services
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </Section>
  );
}
