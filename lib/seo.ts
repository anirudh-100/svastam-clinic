import type { Metadata } from "next";
import { clinic } from "./clinic";
import { absoluteUrl } from "./utils";

interface SeoOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

export function buildMetadata({ title, description, path = "/", image, noIndex }: SeoOptions): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image ?? "/og-image.jpg";
  return {
    title,
    description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://svastamskinandhairclinic.com"),
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: clinic.name,
      locale: "en_IN",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "LocalBusiness", "MedicalClinic"],
    "@id": absoluteUrl("/#clinic"),
    name: clinic.name,
    alternateName: clinic.legalName,
    description: clinic.description,
    url: absoluteUrl("/"),
    telephone: clinic.phone,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${clinic.address.line1}, ${clinic.address.line2}`,
      addressLocality: clinic.address.city,
      addressRegion: clinic.address.state,
      postalCode: clinic.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.6908,
      longitude: 77.1826,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    image: absoluteUrl("/og-image.jpg"),
    medicalSpecialty: ["Dermatology", "CosmeticProcedure", "Aesthetic"],
    sameAs: Object.values(clinic.socials),
  };
}

export function physicianJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": absoluteUrl("/about#doctor"),
    name: clinic.doctor.name,
    description: `${clinic.doctor.qualifications}. ${clinic.doctor.experienceYears}+ years of experience in dermatology, cosmetology and laser treatments.`,
    image: absoluteUrl("/images/doctor/Dr.NeeharikaStand.webp"),
    medicalSpecialty: clinic.doctor.specialties,
    worksFor: { "@id": absoluteUrl("/#clinic") },
    hasCredential: clinic.doctor.qualifications,
    memberOf: clinic.memberships.map((name) => ({ "@type": "MedicalOrganization", name })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(service: { name: string; description: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.name,
    description: service.description,
    url: absoluteUrl(`/services/${service.slug}`),
    procedureType: "https://schema.org/TherapeuticProcedure",
    performer: { "@id": absoluteUrl("/about#doctor") },
  };
}

export function reviewsJsonLd(reviews: { author: string; rating: number; body: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": absoluteUrl("/#clinic"),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1),
      reviewCount: reviews.length.toString(),
      bestRating: "5",
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewRating: { "@type": "Rating", ratingValue: r.rating.toString(), bestRating: "5" },
      reviewBody: r.body,
    })),
  };
}
