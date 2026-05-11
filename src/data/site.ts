/**
 * All page content lives here. Edit this file to customize the landing page
 * without touching any component code.
 */

export const site = {
  doctor: {
    name: "Dr. Helena Costa",
    specialty: "Clinical Cardiology & Preventive Care",
    credentials: "MD, PhD — Board-certified Cardiologist",
    tagline: "Modern cardiology with a human touch.",
    photoUrl: "", // Add a portrait URL or import a local asset later
  },

  contact: {
    phone: "+1 (555) 010-2024",
    email: "contact@drhelenacosta.com",
    address: "240 Wellness Avenue, Suite 12 — Lisbon",
    bookingUrl: "#contact",
  },

  social: {
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
  },

  navigation: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Why me", href: "#why" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "Cardiology · Preventive Medicine",
    title: "Heart care, grounded in evidence and empathy.",
    subtitle:
      "Personalized cardiovascular evaluation, prevention plans, and follow-up — for patients who want clarity and a long-term partner in their health.",
    primaryCta: { label: "Book a consultation", href: "#contact" },
    secondaryCta: { label: "View services", href: "#services" },
    highlights: [
      "12+ years of clinical experience",
      "Board-certified specialist",
      "In-person and telemedicine visits",
    ],
  },

  about: {
    title: "About Dr. Costa",
    paragraphs: [
      "Dr. Helena Costa is a board-certified cardiologist with over a decade of experience in clinical and preventive cardiology. She trained at leading European hospitals and completed her PhD on early markers of cardiovascular risk.",
      "Her practice focuses on long-term partnerships with patients: thorough evaluations, transparent explanations, and care plans that fit real life — not just lab values.",
    ],
    badges: [
      "MD, University of Lisbon",
      "PhD, Cardiovascular Risk",
      "ESC Member",
      "Telehealth-certified",
    ],
  },

  services: [
    {
      title: "Cardiology Consultation",
      description:
        "Comprehensive evaluation of cardiovascular health, with personalized recommendations and follow-up.",
      icon: "stethoscope",
    },
    {
      title: "Preventive Cardiology",
      description:
        "Risk assessment, lifestyle plans, and screening tailored to your personal and family history.",
      icon: "heart-pulse",
    },
    {
      title: "Hypertension Management",
      description:
        "Modern protocols to control blood pressure safely, with adjustments based on real-life data.",
      icon: "activity",
    },
    {
      title: "Telemedicine Follow-up",
      description:
        "Secure online visits for follow-up, medication review, and questions between in-person appointments.",
      icon: "video",
    },
    {
      title: "Pre-operative Clearance",
      description:
        "Cardiac risk assessment before surgery or other procedures, coordinated with your medical team.",
      icon: "clipboard-check",
    },
    {
      title: "Athlete Cardiology",
      description:
        "Cardiovascular screening and performance support for amateur and competitive athletes.",
      icon: "dumbbell",
    },
  ],

  whyChoose: {
    title: "A practice built on trust",
    subtitle:
      "Modern medicine doesn't have to feel cold. Here is what you can expect from every appointment.",
    items: [
      {
        title: "Evidence-based care",
        description:
          "Treatment plans grounded in current cardiology guidelines and peer-reviewed research.",
        icon: "book-open-check",
      },
      {
        title: "Real conversations",
        description:
          "Time to ask questions, understand your results, and decide on next steps together.",
        icon: "message-square-heart",
      },
      {
        title: "Continuity of care",
        description:
          "Long-term follow-up so your plan adapts as your life and health evolve.",
        icon: "calendar-clock",
      },
      {
        title: "Privacy first",
        description:
          "Your records and consultations are handled with strict confidentiality and compliance.",
        icon: "shield-check",
      },
    ],
  },

  testimonials: [
    {
      quote:
        "Dr. Costa took the time to explain everything in a way I actually understood. I finally feel in control of my heart health.",
      author: "Marta R.",
      context: "Patient since 2022",
    },
    {
      quote:
        "Thorough, calm, and incredibly knowledgeable. The follow-up has been excellent — even online.",
      author: "João P.",
      context: "Hypertension follow-up",
    },
    {
      quote:
        "After years of vague answers, I left her office with a clear plan. That alone was worth it.",
      author: "Sofia A.",
      context: "Preventive consultation",
    },
  ],

  faq: [
    {
      question: "Do I need a referral to book an appointment?",
      answer:
        "No referral is required. You can book a consultation directly through the contact form or by phone.",
    },
    {
      question: "Do you accept health insurance?",
      answer:
        "Yes — most major private plans are accepted. Please mention your provider when booking and we'll confirm coverage.",
    },
    {
      question: "Are telemedicine visits available?",
      answer:
        "Yes. Telemedicine is available for follow-up consultations and selected new-patient visits, with full medical records on file.",
    },
    {
      question: "What should I bring to my first appointment?",
      answer:
        "Any recent exams, a list of medications you currently take, and questions you'd like to discuss. We'll take care of the rest.",
    },
  ],

  seo: {
    title:
      "Dr. Helena Costa — Clinical Cardiology & Preventive Care in Lisbon",
    description:
      "Board-certified cardiologist offering personalized cardiology consultations, preventive care, hypertension management, and telemedicine follow-up.",
    url: "https://example.com",
    locale: "en_US",
  },
} as const;

export type Site = typeof site;
