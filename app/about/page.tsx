import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, Award, Briefcase, BookOpen } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { StatsSection } from "@/components/sections/stats";
import { buildMetadata } from "@/lib/seo";
import { clinic, doctorStats } from "@/lib/clinic";

export const metadata: Metadata = buildMetadata({
  title: "About Dr. Neeharika Goyal — 20+ Years in Dermatology",
  description:
    "Meet Dr. Neeharika Goyal, MD Dermatology, DNB. Over two decades of international dermatology experience at Svastam Skin & Hair Clinic, New Delhi.",
  path: "/about",
});

const milestones = [
  {
    icon: GraduationCap,
    title: "PG Trainee at Safdarjung Hospital",
    body: "Junior Resident at the Department of Dermatology under Dr. V. Ramesh, HOD and Professor, VMMC & Safdarjung Hospital, New Delhi.",
  },
  {
    icon: Briefcase,
    title: "Consultant at Dermaworld Skin & Hair",
    body: "Worked as Consultant Dermatologist at one of Delhi's leading dermatology chains before founding her own practice.",
  },
  {
    icon: Briefcase,
    title: "Senior Resident at DDU Hospital",
    body: "Senior Resident in the Department of Dermatology at Deen Dayal Upadhyay Hospital, Government of NCT New Delhi.",
  },
  {
    icon: Award,
    title: "Faculty — ACNE INDIA & DAAS SUMMIT",
    body: "Workshops on acne surgeries, lasers, dermoscopy in melasma & hyperpigmentation, and the role of lasers in acne.",
  },
  {
    icon: BookOpen,
    title: "Published Research",
    body: "Papers and e-posters on clinical and dermoscopic features of melasma, eccrine angiomatous hamartoma with mucoepidermoid carcinoma, and multiple cutaneous reticulohistiocytomas.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24 bg-gradient-to-br from-[color:var(--color-primary-50)] via-[color:var(--color-cream)] to-[color:var(--color-rose-50)]">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5 flex items-center gap-3">
                <span className="gold-line" /> About the Doctor
              </p>
              <h1 className="mb-6 max-w-[18ch]">
                Two decades of care.<br />
                <em className="not-italic text-[color:var(--color-primary-500)]">A lifetime of trust.</em>
              </h1>
              <p className="text-lg text-[color:var(--color-graphite)] leading-relaxed max-w-xl">
                Dr. Neeharika Goyal is a board-certified consultant dermatologist whose practice is
                built on scientific rigour, aesthetic sensibility, and genuinely unhurried care.
                She has trained at some of India&apos;s most respected dermatology departments —
                and it shows in every consultation.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {clinic.memberships.map((m) => (
                  <span
                    key={m}
                    className="rounded-full bg-white border border-[color:var(--color-stone-dark)] px-4 py-1.5 text-xs font-medium text-[color:var(--color-charcoal)]"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-2xl)] bg-[color:var(--color-stone)] shadow-[var(--shadow-deep)]">
                  <Image
                    src="/images/doctor/Dr.NeeharikaStand.webp"
                    alt="Dr. Neeharika Goyal"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="absolute -top-5 -right-5 h-24 w-24 border-t-2 border-r-2 border-[color:var(--color-gold-500)] rounded-tr-[var(--radius-2xl)] -z-10" aria-hidden />
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {doctorStats.map((s) => (
                    <div key={s.label} className="rounded-xl bg-white border border-[color:var(--color-stone-dark)] p-4 text-center">
                      <p className="font-serif text-2xl text-[color:var(--color-primary-500)]">{s.value}</p>
                      <p className="text-[10px] text-[color:var(--color-graphite)] mt-1 leading-tight">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Philosophy */}
      <Section className="bg-white" eyebrow="Philosophy" heading="Care that begins with listening">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-5 text-[color:var(--color-graphite)] leading-relaxed">
            <p>
              Dermatology is personal. The same condition presents differently in every patient —
              shaped by skin type, hormones, lifestyle, climate, and emotional wellbeing. Dr. Neeharika&apos;s
              practice is rooted in the belief that treatment should start with genuinely understanding
              you, not just your diagnosis.
            </p>
            <p>
              That means unhurried consultations, thorough examinations, and treatment plans designed
              collaboratively. It means honest guidance about what treatments will — and will not —
              do. And it means an ethical commitment to never selling what you don&apos;t need.
            </p>
            <p className="text-[color:var(--color-charcoal)] font-serif text-xl leading-snug">
              &ldquo;To provide vast expertise and affordable dermatology services to humanity,
              ensuring a healthier and brighter future for all.&rdquo;
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--color-gold-600)]">
              — Dr. Neeharika Goyal
            </p>
          </div>
          <Reveal>
            <div className="rounded-[var(--radius-2xl)] bg-[color:var(--color-stone)] p-8">
              <h3 className="font-serif text-2xl mb-5">Areas of Expertise</h3>
              <ul className="grid gap-3 text-sm text-[color:var(--color-charcoal)]">
                <li>· Medical &amp; cosmetic dermatology</li>
                <li>· Laser treatments &amp; aesthetic procedures</li>
                <li>· Botox &amp; dermal fillers</li>
                <li>· Chemical &amp; organic peels</li>
                <li>· PRP, GFC &amp; hair restoration</li>
                <li>· Dermoscopy of melasma &amp; hyperpigmentation</li>
                <li>· Acne surgeries &amp; scar revision</li>
                <li>· Case histories &amp; thorough clinical examination</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Journey */}
      <Section className="bg-[color:var(--color-cream)]" eyebrow="Career" heading="A journey across the best of Indian dermatology">
        <div className="max-w-3xl space-y-6">
          {milestones.map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal key={i} delay={i * 0.06}>
                <div className="flex gap-5 rounded-[var(--radius-xl)] border border-[color:var(--color-stone-dark)] bg-white p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-primary-50)] text-[color:var(--color-primary-500)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl mb-1.5">{m.title}</h3>
                    <p className="text-sm text-[color:var(--color-graphite)] leading-relaxed">{m.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <StatsSection />
      <CtaSection />
    </>
  );
}
