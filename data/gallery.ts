export interface GalleryItem {
  src: string;
  alt: string;
  caption?: string;
  category: "results" | "treatment" | "clinic";
  aspect: "portrait" | "landscape" | "square";
}

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/gallery/result-01.webp",
    alt: "Patient transformation — skin treatment result",
    caption: "Skin rejuvenation",
    category: "results",
    aspect: "portrait",
  },
  {
    src: "/images/gallery/result-02.webp",
    alt: "Patient transformation — acne & pigmentation",
    caption: "Acne & pigmentation",
    category: "results",
    aspect: "portrait",
  },
  {
    src: "/images/gallery/result-03.webp",
    alt: "Patient transformation — anti-aging treatment",
    caption: "Anti-aging",
    category: "results",
    aspect: "portrait",
  },
  {
    src: "/images/gallery/result-04.webp",
    alt: "Patient transformation — laser treatment",
    caption: "Laser treatment",
    category: "results",
    aspect: "portrait",
  },
  {
    src: "/images/gallery/treatment-02.webp",
    alt: "Dermatology treatment at Svastam Clinic",
    caption: "Advanced laser therapy",
    category: "treatment",
    aspect: "landscape",
  },
  {
    src: "/images/gallery/treatment-05.webp",
    alt: "Skin rejuvenation session",
    caption: "Skin rejuvenation",
    category: "treatment",
    aspect: "landscape",
  },
  {
    src: "/images/gallery/treatment-07.webp",
    alt: "Chemical peel session",
    caption: "Chemical peel",
    category: "treatment",
    aspect: "landscape",
  },
  {
    src: "/images/gallery/treatment-08.webp",
    alt: "Mole & lesion removal",
    caption: "Minor procedures",
    category: "treatment",
    aspect: "landscape",
  },
  {
    src: "/images/gallery/treatment-12.webp",
    alt: "Carbon laser glow treatment",
    caption: "Carbon laser glow",
    category: "treatment",
    aspect: "landscape",
  },
  {
    src: "/images/gallery/treatment-13.webp",
    alt: "Fractional laser resurfacing",
    caption: "Fractional laser",
    category: "treatment",
    aspect: "landscape",
  },
  {
    src: "/images/gallery/treatment-14.webp",
    alt: "Hair restoration treatment",
    caption: "Hair restoration",
    category: "treatment",
    aspect: "landscape",
  },
  {
    src: "/images/gallery/treatment-17.webp",
    alt: "Aesthetic dermatology session",
    caption: "Aesthetic dermatology",
    category: "treatment",
    aspect: "landscape",
  },
];

export const resultsItems = galleryItems.filter((g) => g.category === "results");
export const treatmentItems = galleryItems.filter((g) => g.category === "treatment");
