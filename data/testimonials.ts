export interface Testimonial {
  author: string;
  city: string;
  treatment?: string;
  rating: 5;
  body: string;
}

export const testimonials: Testimonial[] = [
  {
    author: "Gunjan Sooden",
    city: "New Delhi",
    rating: 5,
    body: "The services are amazing. I've been visiting Dr. Neeharika for the past eight years, and I can't thank her enough for not treating me just as a patient, but as a friend too. I love how she patiently solves all my doubts, and she always has a kind attitude toward her patients.",
  },
  {
    author: "Ashima Puri",
    city: "New Delhi",
    treatment: "Skin Treatment",
    rating: 5,
    body: "I've been seeing Dr. Neeharika Goyal for the past few months, and I can't recommend her enough. From the moment I walked in, the staff was incredibly welcoming and professional. Dr. Neeharika took the time to listen to all of my concerns and explained everything thoroughly.",
  },
  {
    author: "Raj Rajput",
    city: "New Delhi",
    treatment: "Skin Treatment",
    rating: 5,
    body: "Dr. Neeharika Goyal is a true expert. I consulted her for hair loss and was impressed by her knowledge and modern treatments. She explained my condition clearly and provided an effective strategy.",
  },
  {
    author: "Sahil",
    city: "New Delhi",
    treatment: "Hair Loss Problem",
    rating: 5,
    body: "Dr. Neeharika Goyal is a true expert. I consulted her for hair loss and was genuinely impressed by her knowledge and modern approach to treatments.",
  },
  {
    author: "Vanshika Jolly",
    city: "New Delhi",
    treatment: "Laser Hair Treatment",
    rating: 5,
    body: "I recently had laser hair treatment with Dr. Neeharika Goyal in Ashok Vihar, Delhi, and I'm so happy with the results. The clinic uses the latest technology, so I felt confident I was in good hands.",
  },
  {
    author: "Shivani Meena",
    city: "New Delhi",
    treatment: "Pimple Treatment",
    rating: 5,
    body: "Incredible experience. I was suffering from pimples for the last 6–7 years. Now I am 100% satisfied. No marks, no pimples, just clear and healthy skin.",
  },
  {
    author: "Richa Gupta",
    city: "New Delhi",
    treatment: "Acne & Scar Treatment",
    rating: 5,
    body: "Dr. Neeharika is the best dermatologist in my experience. She knows her job well — good with diagnosis and treatment. I literally got transformed.",
  },
];
