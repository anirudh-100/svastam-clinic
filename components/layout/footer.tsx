import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";
import { Logo } from "./logo";
import { clinic } from "@/lib/clinic";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-[color:var(--color-charcoal)] text-white">
      <div className="container-tight container-px py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4 flex flex-col gap-6">
            <Logo tone="light" />
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Premium dermatology, aesthetic and laser skincare by Dr. Neeharika Goyal — 20+ years of international experience in the heart of New Delhi.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={clinic.socials.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-[color:var(--color-primary-500)] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={clinic.socials.facebook}
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-[color:var(--color-primary-500)] transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-[color:var(--color-gold-500)] mb-5">
              Services
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-white/70 hover:text-white transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-[color:var(--color-gold-500)] font-medium hover:underline">
                  View all services →
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-[color:var(--color-gold-500)] mb-5">
              Explore
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="/about" className="text-white/70 hover:text-white">About Dr. Neeharika</Link></li>
              <li><Link href="/gallery" className="text-white/70 hover:text-white">Gallery</Link></li>
              <li><Link href="/testimonials" className="text-white/70 hover:text-white">Patient Reviews</Link></li>
              <li><Link href="/contact" className="text-white/70 hover:text-white">Contact</Link></li>
              <li><Link href="/privacy-policy" className="text-white/70 hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="text-white/70 hover:text-white">Terms of Service</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-[color:var(--color-gold-500)] mb-5">
              Visit Us
            </h4>
            <ul className="flex flex-col gap-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[color:var(--color-gold-500)]" />
                <span>{clinic.address.full}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[color:var(--color-gold-500)]" />
                <a href={`tel:${clinic.phone.replace(/\s/g, "")}`} className="hover:text-white">{clinic.phone}</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[color:var(--color-gold-500)]" />
                <a href={`mailto:${clinic.email}`} className="hover:text-white break-all">{clinic.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 shrink-0 text-[color:var(--color-gold-500)]" />
                <div className="flex flex-col">
                  {clinic.hours.map((h) => (
                    <span key={h.day}>
                      <span className="text-white/60">{h.day}:</span> {h.time}
                    </span>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {clinic.legalName}. All rights reserved.
          </p>
          <p>
            Designed with clinical precision and a warm heart.
          </p>
        </div>
      </div>
    </footer>
  );
}
