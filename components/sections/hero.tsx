"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-36 pb-20 md:pb-28">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--color-rose-50)] via-[color:var(--color-cream)] to-[color:var(--color-primary-50)]" />
        <div className="absolute right-[-10%] top-[10%] h-[500px] w-[500px] rounded-full bg-[color:var(--color-gold-200)] opacity-30 blur-3xl" />
        <div className="absolute left-[-10%] bottom-[-20%] h-[420px] w-[420px] rounded-full bg-[color:var(--color-primary-200)] opacity-30 blur-3xl" />
      </div>

      <div className="container-tight container-px">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="eyebrow mb-6 flex items-center gap-3"
            >
              <span className="gold-line" /> Dr. Neeharika Goyal · 20+ years experience
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-[16ch] text-balance"
            >
              Radiant skin, <em className="text-[color:var(--color-primary-500)] not-italic">confident you.</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg text-[color:var(--color-graphite)] leading-relaxed"
            >
              Premium dermatology, aesthetic and laser skincare at Ashok Vihar, New Delhi.
              Thoughtfully crafted treatments for your skin, hair and self-confidence — by
              one of India&apos;s most experienced dermatologists.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <ButtonLink href="/contact" variant="primary" size="lg">
                Book ₹1,500 Consultation
              </ButtonLink>
              <ButtonLink
                href={`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(clinic.whatsappMessage)}`}
                variant="outline"
                size="lg"
                target="_blank"
              >
                Chat on WhatsApp
              </ButtonLink>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-[color:var(--color-graphite)]"
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[color:var(--color-gold-500)] text-[color:var(--color-gold-500)]" />
                  ))}
                </div>
                <span className="font-medium text-[color:var(--color-charcoal)]">5.0</span>
                <span>Google Reviews</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[color:var(--color-primary-500)]" />
                <span>IADVL · ACSI · Allergan</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[color:var(--color-gold-500)]" />
                <span>15,000+ patients treated</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto w-full max-w-md"
            >
              {/* Hero portrait card */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[color:var(--color-stone)] shadow-[var(--shadow-deep)]">
                <Image
                  src="/images/doctor/Dr.NeeharikaStand.webp"
                  alt="Dr. Neeharika Goyal, Consultant Dermatologist at Svastam Skin & Hair Clinic"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 pt-16">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/80">Consultant Dermatologist</p>
                  <p className="font-serif text-2xl text-white mt-1">Dr. Neeharika Goyal</p>
                  <p className="text-sm text-white/80">MD Dermatology · DNB Dermatology</p>
                </div>
              </div>

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -left-6 bottom-16 rounded-2xl bg-white shadow-[var(--shadow-lift)] px-5 py-4 border border-[color:var(--color-stone-dark)]"
              >
                <p className="font-serif text-2xl text-[color:var(--color-primary-500)]">4,500+</p>
                <p className="text-xs text-[color:var(--color-graphite)] mt-1">Laser procedures</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -right-4 top-12 rounded-2xl bg-[color:var(--color-gold-500)] shadow-[var(--shadow-lift)] px-5 py-4 text-white"
              >
                <p className="font-serif text-2xl">20+</p>
                <p className="text-xs opacity-90 mt-1">Years of experience</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
