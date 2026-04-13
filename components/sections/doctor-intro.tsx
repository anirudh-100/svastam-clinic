import Image from "next/image";
import { GraduationCap, Award, Briefcase } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { doctorStats } from "@/lib/clinic";

export function DoctorIntroSection() {
  return (
    <Section className="bg-white" id="doctor">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="relative mx-auto max-w-md">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-2xl)] bg-[color:var(--color-stone)] shadow-[var(--shadow-deep)]">
                <Image
                  src="/images/doctor/Dr.Neeharika Goyal.webp"
                  alt="Dr. Neeharika Goyal at her consultation desk"
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
              {/* Accent frame */}
              <div className="absolute -top-5 -left-5 h-24 w-24 border-t-2 border-l-2 border-[color:var(--color-gold-500)] rounded-tl-[var(--radius-2xl)] -z-10" aria-hidden />
              <div className="absolute -bottom-6 -right-6 rounded-2xl bg-[color:var(--color-gold-500)] text-white p-5 shadow-[var(--shadow-lift)]">
                <p className="font-serif text-3xl leading-none">20+</p>
                <p className="text-xs mt-2 tracking-wide">Years Experience</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <p className="eyebrow mb-4 flex items-center gap-3">
              <span className="gold-line" /> Meet Dr. Neeharika Goyal
            </p>
            <h2 className="mb-6">
              A dermatologist <em className="not-italic text-[color:var(--color-primary-500)]">who listens</em>
              <br className="hidden md:block" /> before she treats.
            </h2>
            <p className="text-[color:var(--color-graphite)] leading-relaxed mb-4">
              Dr. Neeharika Goyal is a board-certified consultant dermatologist with over two decades
              of experience, trained at VMMC &amp; Safdarjung Hospital under Dr. V. Ramesh and formerly
              with Dermaworld and Deen Dayal Upadhyay Hospital.
            </p>
            <p className="text-[color:var(--color-graphite)] leading-relaxed mb-8">
              She is a faculty member at the ACNE INDIA SUMMIT and DAAS SUMMIT, a published researcher
              on melasma and rare dermatological conditions, and an active member of IADVL, ACSI and the
              Allergan Medical Institute.
            </p>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <GraduationCap className="h-5 w-5 mt-0.5 text-[color:var(--color-primary-500)] shrink-0" />
                <span className="text-sm text-[color:var(--color-charcoal)]">
                  <strong>MD Dermatology, DNB Dermatology</strong> — Leprosy &amp; Venerology
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Briefcase className="h-5 w-5 mt-0.5 text-[color:var(--color-primary-500)] shrink-0" />
                <span className="text-sm text-[color:var(--color-charcoal)]">
                  <strong>Former Senior Resident</strong> — Department of Dermatology, DDU Hospital
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Award className="h-5 w-5 mt-0.5 text-[color:var(--color-primary-500)] shrink-0" />
                <span className="text-sm text-[color:var(--color-charcoal)]">
                  <strong>Faculty</strong> — ACNE INDIA SUMMIT &amp; DAAS SUMMIT
                </span>
              </li>
            </ul>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {doctorStats.map((s) => (
                <div key={s.label} className="rounded-xl bg-[color:var(--color-stone)] p-4">
                  <p className="font-serif text-2xl text-[color:var(--color-primary-500)]">{s.value}</p>
                  <p className="text-xs text-[color:var(--color-graphite)] mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>

            <ButtonLink href="/about" variant="outline" size="md">
              Read her full story
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
