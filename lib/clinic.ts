export const clinic = {
  name: "Svastam Skin & Hair Clinic",
  legalName: "Svastam Skin & Hair Clinic (A unit of Svastam Wellness Clinic)",
  tagline: "Where Radiant Skin & Hair Meets Exceptional Care",
  shortTagline: "Clinical luxury dermatology in New Delhi",
  description:
    "Premium dermatology, aesthetic and laser skincare by Dr. Neeharika Goyal — 20+ years of international experience in Ashok Vihar, New Delhi.",
  phone: "+91 9971328080",
  phoneDigits: "919971328080",
  whatsapp: "919971328080",
  whatsappMessage: "Hi, I'd like to book a consultation with Dr. Neeharika Goyal.",
  email: "clinic@svastamskinandhairclinic.com",
  address: {
    line1: "A-98, Near Phase 2, Ashok Vihar II",
    line2: "Gurudwara, Phase 2, Ashok Vihar",
    city: "New Delhi",
    state: "Delhi",
    postalCode: "110052",
    country: "India",
    full: "A-98, Near Phase 2, Ashok Vihar II, Gurudwara, Phase 2, Ashok Vihar, New Delhi 110052",
  },
  hours: [
    { day: "Monday – Saturday", time: "10:00 AM – 7:00 PM" },
    { day: "Sunday", time: "By Appointment" },
  ],
  consultationFee: 1500,
  consultationIncludes: "Free AI Skin Assessment & Glow Peel Session",
  memberships: ["IADVL", "ACSI", "Allergan Medical Institute"],
  socials: {
    google: "https://www.google.com/search?q=Svastam+Skin+and+Hair+Clinic+Ashok+Vihar",
    instagram: "https://www.instagram.com/svastamskinandhairclinic",
    facebook: "https://www.facebook.com/svastamskinandhairclinic",
  },
  doctor: {
    name: "Dr. Neeharika Goyal",
    qualifications: "MD Dermatology, DNB Dermatology, Leprosy & Venerology",
    experienceYears: 20,
    specialties: ["Cosmetology", "Dermatology", "Laser Treatment", "Aesthetic Services"],
  },
} as const;

export const stats = [
  { value: "20+", label: "Years of International Experience" },
  { value: "15,000+", label: "Happy Patients Across India & World" },
  { value: "10,000+", label: "Laser, Anti-Ageing & Pigmentation Treatments" },
  { value: "5,000+", label: "Mole Removal, Earlobe Repair & More" },
];

export const doctorStats = [
  { value: "4,500+", label: "Laser Hair Removal procedures" },
  { value: "5,500+", label: "Acne Scar & Anti-Aging treatments" },
  { value: "5,000+", label: "Pigmentation & Wrinkle treatments" },
];

export const whyChooseUs = [
  {
    title: "New-Age Practice",
    body: "Indian hospitality meets modern dermatology in a calm, unhurried clinical environment.",
  },
  {
    title: "Holistic Approach",
    body: "We don't just treat skin and hair — we restore general health and long-term wellness.",
  },
  {
    title: "US FDA-Approved Equipment",
    body: "Modern, state-of-the-art lasers and devices operated by qualified, well-trained staff.",
  },
  {
    title: "International Experience",
    body: "Board-certified expertise drawn from 20+ years across top Delhi hospitals and clinics.",
  },
  {
    title: "Cashless & No-Cost EMI",
    body: "Star Health and Practo partnerships make premium care accessible to everyone.",
  },
  {
    title: "Recognised Memberships",
    body: "IADVL, ACSI, and Allergan Medical Institute — peer-recognised, research-active dermatology.",
  },
];
