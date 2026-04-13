import {
  Zap,
  Sparkles,
  Flower2,
  Sun,
  Wand2,
  Droplets,
  Scissors,
  Circle,
  Flame,
  Gem,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  name: string;
  shortName?: string;
  tagline: string;
  summary: string;
  image: string;
  icon: LucideIcon;
  hero: {
    eyebrow: string;
    headline: string;
    body: string;
  };
  highlights: string[];
  howItWorks: { step: string; title: string; body: string }[];
  idealFor: string[];
  downtime: string;
  sessions: string;
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: "laser-hair-removal",
    name: "Laser Hair Removal",
    tagline: "Smooth, permanent, painless",
    summary:
      "Advanced FDA-approved diode laser technology for permanent hair reduction on face and body. Safe for Indian skin tones.",
    image: "/images/gallery/treatment-02.webp",
    icon: Zap,
    hero: {
      eyebrow: "Laser Treatment",
      headline: "Permanent hair reduction, gentler than ever",
      body: "Our 800nm diode laser delivers long-lasting smoothness for face, underarms, legs, arms, bikini and back. Dr. Neeharika has personally performed 4,500+ procedures — so you are always in expert hands.",
    },
    highlights: [
      "Safe and effective for all Indian skin types",
      "FDA-approved diode laser technology",
      "Minimal discomfort with built-in cooling",
      "Permanent hair reduction after full course",
      "4,500+ procedures performed by Dr. Neeharika",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Skin assessment",
        body: "Dr. Neeharika personally evaluates your skin type, hair density and medical history.",
      },
      {
        step: "02",
        title: "Preparation",
        body: "The treatment area is cleaned, shaved and cooled. A topical numbing cream may be applied.",
      },
      {
        step: "03",
        title: "Laser session",
        body: "Pulses of concentrated light target hair follicles — most sessions are 15 to 45 minutes.",
      },
      {
        step: "04",
        title: "Recovery",
        body: "You can return to routine immediately. Mild redness fades within a few hours.",
      },
    ],
    idealFor: [
      "Unwanted facial or body hair",
      "Ingrown hairs or razor bumps",
      "PCOS-related hirsutism",
      "Sensitive skin that reacts to waxing or threading",
    ],
    downtime: "None",
    sessions: "6 to 8 sessions at 4-to-6-week intervals",
    faqs: [
      {
        q: "Is laser hair removal painful?",
        a: "Most patients describe it as a mild warm snap. Our diode laser has built-in contact cooling which makes sessions comfortable.",
      },
      {
        q: "How many sessions will I need?",
        a: "Typically 6 to 8 sessions, spaced 4 to 6 weeks apart. Results depend on hormones, skin type and hair thickness.",
      },
      {
        q: "Is it safe for Indian skin?",
        a: "Yes. We use wavelengths specifically chosen for South Asian skin tones to minimise risk of pigmentation change.",
      },
    ],
  },
  {
    slug: "acne-treatment",
    name: "Acne & Scar Correction",
    tagline: "Clear skin, restored confidence",
    summary:
      "Medical-grade acne treatment combining topical, oral and in-clinic procedures — plus Microneedling RF and fractional laser for scars.",
    image: "/images/gallery/treatment-05.webp",
    icon: Sparkles,
    hero: {
      eyebrow: "Medical Dermatology",
      headline: "Lasting relief from acne and acne scars",
      body: "From hormonal acne to deep rolling scars, Dr. Neeharika designs personalised protocols using Microneedling RF, ResurFX laser resurfacing, and targeted medical therapy — over 5,500 treatments performed.",
    },
    highlights: [
      "Microneedling RF for tightening and pore closure",
      "Laser resurfacing with ResurFX and Palomar 1540",
      "Medical therapy for active acne",
      "Custom chemical peels to even skin tone",
      "Scientifically-validated, dermatologist-led care",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Diagnosis",
        body: "A thorough consultation identifies acne type, severity and underlying triggers like hormones or diet.",
      },
      {
        step: "02",
        title: "Personalised protocol",
        body: "A treatment plan combining in-clinic procedures, topicals and — when appropriate — oral medication.",
      },
      {
        step: "03",
        title: "Procedures",
        body: "Sessions may include Microneedling RF, fractional laser, chemical peels, or extractions.",
      },
      {
        step: "04",
        title: "Maintenance",
        body: "Medical-grade skincare and lifestyle guidance to maintain results long-term.",
      },
    ],
    idealFor: [
      "Active acne and breakouts",
      "Post-acne pigmentation",
      "Atrophic and rolling acne scars",
      "Open pores and uneven texture",
    ],
    downtime: "1 to 3 days for advanced procedures",
    sessions: "4 to 6 sessions per protocol",
    faqs: [
      {
        q: "Can chemical peels treat acne?",
        a: "Yes. Salicylic acid peels in particular unclog pores, reduce oil and kill acne-causing bacteria.",
      },
      {
        q: "Do acne scars ever fully go away?",
        a: "With the right combination of treatments, most patients see 60 to 90% improvement in scar appearance.",
      },
      {
        q: "Will my acne come back after treatment?",
        a: "Not if the underlying cause is addressed. Dr. Neeharika provides a clear maintenance plan.",
      },
    ],
  },
  {
    slug: "anti-aging",
    name: "Anti-Aging Treatments",
    tagline: "Age gracefully, naturally",
    summary:
      "Botox, dermal fillers, skin boosters and collagen-stimulating procedures that preserve your natural expression.",
    image: "/images/gallery/treatment-07.webp",
    icon: Flower2,
    hero: {
      eyebrow: "Aesthetic Medicine",
      headline: "Your face, more rested — never frozen",
      body: "Dr. Neeharika is an Allergan Medical Institute member and has performed over 5,500 anti-aging procedures. Expect subtle, elegant results that age beautifully with you.",
    },
    highlights: [
      "Botulinum toxin for dynamic wrinkles",
      "HA fillers for volume and contour",
      "Skin boosters for hydration and glow",
      "Collagen-stimulating polynucleotides",
      "Member of Allergan Medical Institute",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Facial analysis",
        body: "A detailed assessment maps your unique facial anatomy and identifies where treatment will be most effective.",
      },
      {
        step: "02",
        title: "Treatment design",
        body: "Dr. Neeharika designs a conservative, age-appropriate plan focused on natural results.",
      },
      {
        step: "03",
        title: "Procedure",
        body: "Treatments typically take 20 to 45 minutes with numbing cream for comfort.",
      },
      {
        step: "04",
        title: "Follow-up",
        body: "A 2-week review to refine and ensure you love your results.",
      },
    ],
    idealFor: [
      "Frown lines, forehead lines, crow's feet",
      "Loss of cheek and temple volume",
      "Fine lines and dehydrated skin",
      "Early signs of aging (preventative)",
    ],
    downtime: "None to minimal",
    sessions: "Single session, refreshed every 6 to 12 months",
    faqs: [
      {
        q: "Will I look frozen after Botox?",
        a: "Not with Dr. Neeharika. She is conservative by design — you will look refreshed, not different.",
      },
      {
        q: "How long do fillers last?",
        a: "HA fillers typically last 9 to 18 months depending on the product and area treated.",
      },
    ],
  },
  {
    slug: "skin-pigmentation",
    name: "Skin Pigmentation Treatment",
    tagline: "Even, radiant complexion",
    summary:
      "Targeted treatment for melasma, sun damage, post-inflammatory hyperpigmentation and dark spots using Q-switched laser and medical therapy.",
    image: "/images/gallery/treatment-08.webp",
    icon: Sun,
    hero: {
      eyebrow: "Medical Dermatology",
      headline: "Clear, even, glowing skin",
      body: "Pigmentation is complex — it needs a dermatologist, not a spa. Dr. Neeharika combines Q-switched Nd:YAG laser, custom cosmeceuticals and strict photoprotection for lasting brightness.",
    },
    highlights: [
      "Q-switched Nd:YAG laser for deep pigment",
      "Medical-grade brightening protocols",
      "Safe for darker Indian skin tones",
      "Targeted therapy for melasma",
      "5,000+ pigmentation cases treated",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Diagnosis",
        body: "Dermoscopy to classify pigment type — epidermal, dermal, or mixed — which determines the best treatment.",
      },
      {
        step: "02",
        title: "Medical therapy",
        body: "Prescription-strength brightening ingredients started at home to prepare the skin.",
      },
      {
        step: "03",
        title: "In-clinic sessions",
        body: "Q-switched laser or chemical peels spaced 3 to 4 weeks apart.",
      },
      {
        step: "04",
        title: "Maintenance",
        body: "Daily sunscreen and maintenance skincare to prevent recurrence.",
      },
    ],
    idealFor: [
      "Melasma and chloasma",
      "Sun spots and age spots",
      "Post-inflammatory hyperpigmentation",
      "Dark underarms, knees, elbows",
    ],
    downtime: "None to 2 days",
    sessions: "4 to 8 sessions depending on severity",
    faqs: [
      {
        q: "Can pigmentation be permanently cured?",
        a: "Many types can be dramatically improved. Melasma needs ongoing maintenance, but becomes very manageable.",
      },
      {
        q: "Is Q-switched laser safe for Indian skin?",
        a: "Yes, it is specifically suited for darker skin tones when used by an experienced dermatologist.",
      },
    ],
  },
  {
    slug: "non-surgical-facelift",
    name: "Non-Surgical Face Lift (Ultherapy)",
    shortName: "Ultherapy",
    tagline: "Lift without surgery",
    summary:
      "FDA-cleared focused ultrasound that lifts, tightens and redefines the jaw, neck and brow — no needles, no downtime.",
    image: "/images/gallery/treatment-12.webp",
    icon: Wand2,
    hero: {
      eyebrow: "Ultherapy",
      headline: "The gold standard in non-surgical lifting",
      body: "Ultherapy bypasses the surface to deliver focused ultrasound energy at precise depths, stimulating new collagen in the skin's foundation. Over 2.5 million treatments performed worldwide.",
    },
    highlights: [
      "FDA-cleared, clinically proven",
      "No needles, no cuts, no downtime",
      "Bloodless and painless",
      "Lifts jawline, neck and brow",
      "Results build over 2 to 3 months and can improve up to 6 months",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Ultrasound imaging",
        body: "Dr. Neeharika visualises the deeper tissue layers before treatment to plan precisely.",
      },
      {
        step: "02",
        title: "Focused ultrasound",
        body: "Energy is delivered at specific depths to stimulate new collagen production.",
      },
      {
        step: "03",
        title: "Collagen regeneration",
        body: "Over 2 to 3 months, new collagen gradually tightens and lifts the skin.",
      },
      {
        step: "04",
        title: "Results",
        body: "Visible lifting of jaw, neck folds, double chin and brow — with continued improvement for up to 6 months.",
      },
    ],
    idealFor: [
      "Sagging jawline and jowls",
      "Loose skin on the neck",
      "Double chin",
      "Drooping brow",
      "Early facial aging without wanting surgery",
    ],
    downtime: "None",
    sessions: "Typically 1 session, refreshed every 12 to 18 months",
    faqs: [
      {
        q: "How does Ultherapy differ from laser treatments?",
        a: "Unlike lasers which target superficial layers, Ultherapy bypasses the surface to deliver focused ultrasound energy at precise depths, stimulating collagen production in the skin's foundation for lifting and tightening.",
      },
      {
        q: "Is Ultherapy safe?",
        a: "Yes — FDA-cleared with over 2.5 million treatments worldwide. It uses traditional ultrasound imaging for safe and precise energy delivery.",
      },
      {
        q: "When will I see results with Ultherapy?",
        a: "Some patients see initial effects immediately, but real results develop over 2 to 3 months as new collagen builds. Results can improve for up to 6 months post-treatment.",
      },
    ],
  },
  {
    slug: "chemical-peels",
    name: "Chemical & Organic Peels",
    tagline: "Reveal fresh, younger skin",
    summary:
      "Customised peels — salicylic, glycolic, lactic, TCA and organic blends — for brightening, acne, pigmentation and texture.",
    image: "/images/gallery/treatment-13.webp",
    icon: Droplets,
    hero: {
      eyebrow: "Medical Peels",
      headline: "Resurface, brighten, renew",
      body: "Chemical peels stimulate cell turnover, boost collagen and remove damaged skin cells. Dr. Neeharika designs peels to your specific skin type and concern — never one-size-fits-all.",
    },
    highlights: [
      "Custom blends for Indian skin",
      "Salicylic, glycolic, lactic, mandelic, TCA and organic options",
      "Brightens dull skin and fades pigmentation",
      "Smooths fine lines and improves texture",
      "Comfortable, predictable, minimal downtime",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Skin prep",
        body: "A 2-week prep with prescription skincare primes your skin for optimal peel response.",
      },
      {
        step: "02",
        title: "Application",
        body: "The peel is carefully applied and timed based on your skin's real-time response.",
      },
      {
        step: "03",
        title: "Neutralisation",
        body: "The peel is neutralised and soothing post-treatment care applied.",
      },
      {
        step: "04",
        title: "Aftercare",
        body: "Daily sunscreen and recovery skincare to protect your fresh skin.",
      },
    ],
    idealFor: [
      "Dull, tired-looking skin",
      "Fine lines and texture",
      "Active acne and post-acne marks",
      "Hyperpigmentation",
    ],
    downtime: "None to 3 days depending on peel depth",
    sessions: "4 to 6 sessions every 2 to 4 weeks",
    faqs: [
      {
        q: "How does a chemical peel help with skin rejuvenation?",
        a: "Chemical peels stimulate cell turnover, boost collagen production, and remove damaged skin cells. This helps reduce fine lines, improve skin texture, and promote overall skin rejuvenation.",
      },
      {
        q: "Can chemical peels help with skin fairness?",
        a: "Chemical peels can help improve overall skin tone and reduce hyperpigmentation, leading to a more even and brighter complexion. Dramatic changes in skin color are not the goal or result of chemical peels.",
      },
      {
        q: "Are there any side effects of chemical peel?",
        a: "Common side effects include temporary redness, dryness, and mild peeling. More intense peels may cause more noticeable peeling and downtime.",
      },
    ],
  },
  {
    slug: "hair-loss-treatment",
    name: "Hair Loss Treatment (GFC)",
    tagline: "Thicker, healthier hair",
    summary:
      "Growth Factor Concentrate (GFC), PRP, mesotherapy, medical therapy and advanced laser — performed personally by Dr. Neeharika.",
    image: "/images/gallery/treatment-14.webp",
    icon: Scissors,
    hero: {
      eyebrow: "Trichology",
      headline: "Regrow, restore, retain",
      body: "Hair loss is highly individual — it needs a dermatologist, not a salon. Dr. Neeharika offers GFC, PRP and medical therapy with complete discretion and privacy.",
    },
    highlights: [
      "GFC — Growth Factor Concentrate",
      "PRP therapy and mesotherapy",
      "Medical therapy for hormonal hair loss",
      "Strict hygiene and confidentiality",
      "Procedures performed personally by Dr. Neeharika",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Trichoscopy",
        body: "A detailed scalp and hair examination identifies the type and stage of hair loss.",
      },
      {
        step: "02",
        title: "Blood work",
        body: "When needed, to identify nutritional or hormonal triggers.",
      },
      {
        step: "03",
        title: "Procedure",
        body: "GFC or PRP prepared and micro-injected into the scalp at growth-critical zones.",
      },
      {
        step: "04",
        title: "Follow-up",
        body: "Monthly sessions and at-home topicals for best results.",
      },
    ],
    idealFor: [
      "Male and female pattern hair loss",
      "Diffuse thinning",
      "Post-pregnancy or post-illness shedding",
      "Early stages of alopecia",
    ],
    downtime: "None",
    sessions: "4 to 6 monthly sessions",
    faqs: [
      {
        q: "Is GFC better than PRP?",
        a: "GFC is a newer-generation concentrate with a standardised growth factor profile — often gentler and more consistent than traditional PRP.",
      },
      {
        q: "Will my hair fall come back after treatment?",
        a: "Not if the underlying cause is addressed and maintenance is followed. Dr. Neeharika provides clear long-term guidance.",
      },
    ],
  },
  {
    slug: "mole-removal",
    name: "Mole Removal & Skin Lesions",
    tagline: "Safe, precise, scar-minimising",
    summary:
      "Radiofrequency and laser removal of moles, skin tags, DPN, milia, earlobe repair and nail surgery — by a board-certified dermatologist.",
    image: "/images/gallery/treatment-17.webp",
    icon: Circle,
    hero: {
      eyebrow: "Minor Surgery",
      headline: "Expert removal, minimal scarring",
      body: "Over 5,000 mole, skin tag, earlobe repair and nail procedures performed. Every lesion is evaluated first to rule out concerning features.",
    },
    highlights: [
      "Radiofrequency and laser techniques",
      "Minimal scarring and quick recovery",
      "Safety-first dermatoscopic evaluation",
      "Earlobe repair and nail surgery available",
      "5,000+ procedures performed",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Dermatoscopic evaluation",
        body: "Every lesion is first examined to confirm it is safe to remove cosmetically.",
      },
      {
        step: "02",
        title: "Local anaesthesia",
        body: "The area is numbed for a comfortable, painless procedure.",
      },
      {
        step: "03",
        title: "Removal",
        body: "Precise radiofrequency or laser removal — usually 5 to 20 minutes per lesion.",
      },
      {
        step: "04",
        title: "Aftercare",
        body: "Simple topical care to support fast, clean healing.",
      },
    ],
    idealFor: [
      "Cosmetic moles on face or body",
      "Skin tags and DPN",
      "Milia and syringomas",
      "Torn earlobes",
      "Ingrown nails",
    ],
    downtime: "3 to 7 days",
    sessions: "Single session in most cases",
    faqs: [
      {
        q: "Will I have a scar?",
        a: "Our techniques minimise scarring, but any procedure leaves a small mark that usually fades significantly over months.",
      },
      {
        q: "Do you check moles for skin cancer?",
        a: "Absolutely. Every mole is evaluated dermoscopically before removal — suspicious lesions are referred for histopathology.",
      },
    ],
  },
  {
    slug: "carbon-laser-glow",
    name: "Carbon Laser Glow",
    tagline: "Instant glow, luxurious feel",
    summary:
      "A luxurious facial laser treatment that removes impurities, tightens pores and instantly rejuvenates your complexion.",
    image: "/images/gallery/result-01.webp",
    icon: Gem,
    hero: {
      eyebrow: "Signature Treatment",
      headline: "The red-carpet glow facial",
      body: "Medical-grade carbon is applied to the skin, then a Q-switched laser vaporises it — exfoliating, tightening pores and revealing instantly fresher, brighter skin.",
    },
    highlights: [
      "Instant glow with zero downtime",
      "Tightens pores and removes impurities",
      "Painless, comfortable experience",
      "Ideal pre-event treatment",
      "Safe for all skin types",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Cleanse",
        body: "Skin is thoroughly cleansed and prepared.",
      },
      {
        step: "02",
        title: "Carbon mask",
        body: "Medical-grade liquid carbon is applied and absorbed into pores.",
      },
      {
        step: "03",
        title: "Laser pass",
        body: "Q-switched laser vaporises the carbon, exfoliating and rejuvenating in the process.",
      },
      {
        step: "04",
        title: "Finish",
        body: "Skin emerges instantly brighter, smoother and glowing.",
      },
    ],
    idealFor: [
      "Dull, tired skin",
      "Enlarged pores",
      "Oily or combination skin",
      "Pre-event or pre-wedding glow",
    ],
    downtime: "None",
    sessions: "Single session, or every 3 to 4 weeks for maintenance",
    faqs: [
      {
        q: "Does it really give instant results?",
        a: "Yes — carbon laser glow is famous for its immediate visible effect, which is why it is so popular before events.",
      },
    ],
  },
  {
    slug: "fractional-laser",
    name: "Fractional Laser",
    tagline: "Transform skin, no surgery",
    summary:
      "Non-ablative fractional laser (ResurFX and Palomar 1540) for fine lines, acne scars, stretch marks and overall texture renewal.",
    image: "/images/gallery/result-02.webp",
    icon: Flame,
    hero: {
      eyebrow: "Advanced Laser",
      headline: "Non-surgical skin transformation",
      body: "Fractional laser creates precise micro-channels that trigger your skin's natural healing, producing new collagen and elastin — without lengthy downtime.",
    },
    highlights: [
      "ResurFX and Palomar 1540 technology",
      "Improves texture, pores, fine lines",
      "Treats acne scars and stretch marks",
      "Safe for darker skin tones",
      "Can be combined with IPL for enhanced results",
    ],
    howItWorks: [
      {
        step: "01",
        title: "Skin prep",
        body: "Numbing cream is applied 30 minutes before treatment.",
      },
      {
        step: "02",
        title: "Laser pass",
        body: "Precise fractional beams create thousands of microscopic treatment zones.",
      },
      {
        step: "03",
        title: "Collagen renewal",
        body: "Over 2 to 6 weeks, new collagen forms and replaces damaged tissue.",
      },
      {
        step: "04",
        title: "Results",
        body: "Smoother, firmer, fresher skin with continued improvement over months.",
      },
    ],
    idealFor: [
      "Fine lines and wrinkles",
      "Acne and chickenpox scars",
      "Stretch marks",
      "Uneven skin texture",
      "Enlarged pores",
    ],
    downtime: "2 to 4 days of mild redness",
    sessions: "3 to 6 sessions every 4 to 6 weeks",
    faqs: [
      {
        q: "What is Erbium Glass laser treatment (ResurFX)?",
        a: "A non-ablative fractional laser treatment that improves skin texture, tone, and overall appearance.",
      },
      {
        q: "Is ResurFX safe for all skin types?",
        a: "Yes, generally safe for all skin types, including darker skin tones.",
      },
      {
        q: "How long do ResurFX results last?",
        a: "Results can last several years with proper skincare and sun protection.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
