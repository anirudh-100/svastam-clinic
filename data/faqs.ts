export interface Faq {
  q: string;
  a: string;
  category?: "general" | "peels" | "ultherapy" | "laser" | "pigmentation";
}

export const generalFaqs: Faq[] = [
  {
    q: "How do I book a consultation with Dr. Neeharika?",
    a: "You can book directly on our contact page, WhatsApp us at +91 99713 28080, or call the clinic. The consultation fee is ₹1,500 and includes a free AI skin assessment and glow peel session.",
    category: "general",
  },
  {
    q: "Where is the clinic located?",
    a: "Svastam Skin & Hair Clinic is located at A-98, Near Phase 2, Ashok Vihar II, Gurudwara, Phase 2, Ashok Vihar, New Delhi 110052. We have no other branches.",
    category: "general",
  },
  {
    q: "Do you offer EMI or cashless payment?",
    a: "Yes. We offer no-cost EMI through our Star Health and Practo partnerships, and cashless facility on major surgical procedures.",
    category: "general",
  },
  {
    q: "How does a chemical peel help with skin rejuvenation?",
    a: "Chemical peels stimulate cell turnover, boost collagen production, and remove damaged skin cells. This helps reduce fine lines, improve skin texture, and promote overall skin rejuvenation.",
    category: "peels",
  },
  {
    q: "Can chemical peels treat acne?",
    a: "Yes. Certain chemical peels are effective in treating acne — they can unclog pores, reduce oil production, and kill acne-causing bacteria. Salicylic acid peels are particularly beneficial for acne-prone skin.",
    category: "peels",
  },
  {
    q: "Can chemical peels help with skin fairness?",
    a: "Chemical peels can help improve overall skin tone and reduce hyperpigmentation, leading to a more even and brighter complexion. Dramatic changes in skin colour are not the goal or result of chemical peels.",
    category: "peels",
  },
  {
    q: "How does Ultherapy differ from laser treatments?",
    a: "Unlike lasers which target superficial layers, Ultherapy bypasses the surface to deliver focused ultrasound energy at precise depths, stimulating collagen production in the skin's foundation for lifting and tightening.",
    category: "ultherapy",
  },
  {
    q: "Is Ultherapy safe?",
    a: "Yes — FDA-cleared with over 2.5 million treatments worldwide. It uses traditional ultrasound imaging for safe and precise energy delivery.",
    category: "ultherapy",
  },
  {
    q: "When will I see results with Ultherapy?",
    a: "Some patients see initial effects immediately, but real results develop over 2 to 3 months as new collagen builds. Results can continue to improve for up to 6 months after treatment.",
    category: "ultherapy",
  },
  {
    q: "Is ResurFX safe for all skin types?",
    a: "Yes — ResurFX is generally safe for all skin types, including darker Indian skin tones.",
    category: "laser",
  },
  {
    q: "What conditions can Q-switched Nd:YAG treat?",
    a: "Pigmentation issues like sun spots and melasma, tattoo removal, skin rejuvenation, acne scars, dark lips, and large pores.",
    category: "pigmentation",
  },
];
