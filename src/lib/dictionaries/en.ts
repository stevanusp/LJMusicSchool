import type { Dictionary } from "../types";

export const en: Dictionary = {
  lang: "en",
  meta: {
    title: "Lucia Jesy Music School — Online & Home-Visit Music Lessons",
    description:
      "Private piano, vocal, flute, guitar, violin and music production lessons with internationally certified teachers. ABRSM, Rockschool & AMEB exam prep — online 24h worldwide and home visits in Jakarta, Bandung & Surabaya.",
    siteName: "Lucia Jesy Music School",
  },
  pages: {
    home: {
      title: "Home",
      description:
        "Private music lessons online 24 hours worldwide, and home visits in Jakarta, Bandung & Surabaya.",
    },
    programs: {
      title: "Programs",
      description:
        "Explore our private one-on-one programs — vocal, piano, flute, guitar, violin and music production.",
    },
    teachers: {
      title: "Teachers",
      description:
        "Meet our internationally certified, degree-holding music teachers.",
    },
    pricing: {
      title: "Pricing",
      description:
        "Transparent monthly plans in USD and IDR — online and home-visit lessons.",
    },
    about: {
      title: "About",
      description: "The story and mission behind Lucia Jesy Music School.",
    },
    faq: {
      title: "FAQ",
      description:
        "Answers on lesson fees, payments, locations and our teachers.",
    },
    contact: {
      title: "Contact",
      description: "Reach us on WhatsApp, email or Instagram.",
    },
  },
  nav: {
    links: [
      { label: "Programs", href: "/programs" },
      { label: "Teachers", href: "/teachers" },
      { label: "Pricing", href: "/pricing" },
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
    cta: "Start Free Trial",
    trialHref: "https://forms.gle/CtewjfMDRtoFypnQ6",
    whatsappHref: "https://wa.me/6281387222268",
  },
  common: {
    homeVisitCities: "Jakarta · Bandung · Surabaya",
    whatsapp: "+62 813-8722-2268",
    email: "LJ.musicschool@gmail.com",
    instagram: "@luciajesymusicschool",
    viewAll: "View all",
  },
  hero: {
    eyebrow: "Online & Home-Visit Music School",
    title: "Music lessons,",
    accent: "beautifully taught",
    tail: "— anywhere on Earth.",
    subtitle:
      "Private one-on-one lessons with internationally certified teachers. Live online 24 hours a day, worldwide — or at your doorstep in Jakarta, Bandung & Surabaya.",
    ctaPrimary: "Start Free Trial",
    ctaSecondary: "Chat on WhatsApp",
    captionName: "Ms Jesy",
    captionRole: "Founder · Vocal & Piano",
    badge1: "Lessons around the clock",
    badge2: "ABRSM · Rockschool · AMEB",
    stats: [
      { value: "06", label: "Instruments & programs" },
      { value: "11", label: "Certified teachers" },
      { value: "24h", label: "Online availability" },
      { value: "03", label: "Home-visit cities" },
    ],
  },
  marquee: [
    "Vocal",
    "Piano",
    "Flute",
    "Guitar",
    "Violin",
    "Music Production",
    "ABRSM",
    "Rockschool",
    "AMEB",
  ],
  trust: {
    title: "Teaching students across the globe",
    line: "Indonesia · United States · United Kingdom · France · Japan · Australia · Germany · Taiwan — and counting.",
  },
  programs: {
    eyebrow: "Our programs",
    title: "One teacher.",
    accent: "One instrument. One you.",
    lede:
      "Private, live and personal — never pre-recorded. Choose your instrument and begin with a free trial.",
    cta: "Explore all programs",
    items: [
      {
        slug: "vocal",
        name: "Vocal",
        tagline: "A voice that's unapologetically yours",
        desc: "Build breath, tone and confidence across styles — from first warm-ups to a full, polished repertoire.",
        image: "prog-vocal.jpg",
        points: [
          "Breath control & healthy technique",
          "Repertoire across classical, pop & jazz",
          "Stage and recording confidence",
        ],
      },
      {
        slug: "piano",
        name: "Piano",
        tagline: "From first scales to concertos",
        desc: "A structured, grade-by-grade path that turns steady discipline into pure musical freedom.",
        image: "prog-piano.jpg",
        points: [
          "Classical and modern styles",
          "ABRSM & Rockschool graded path",
          "Theory woven into every lesson",
        ],
      },
      {
        slug: "flute",
        name: "Flute",
        tagline: "Breathe life into every phrase",
        desc: "Develop a warm, precise tone and the musicianship to shape any melody with intent.",
        image: "prog-flute.jpg",
        points: [
          "Embouchure and breathwork",
          "Tone, intonation and articulation",
          "Ensemble and solo repertoire",
        ],
      },
      {
        slug: "guitar",
        name: "Guitar",
        tagline: "Rhythm, melody — and everything between",
        desc: "From first chords to fluent fingerstyle, lead lines and confident improvisation.",
        image: "prog-guitar.jpg",
        points: [
          "Chords, rhythm and fingerstyle",
          "Lead lines and improvisation",
          "Acoustic and electric",
        ],
      },
      {
        slug: "violin",
        name: "Violin",
        tagline: "Precision, passion and poise",
        desc: "Refined bowing, intonation and expression — built slowly, then played beautifully.",
        image: "prog-violin.jpg",
        points: [
          "Posture and bowing foundations",
          "Intonation and ear training",
          "Solo and ensemble work",
        ],
      },
      {
        slug: "music-production",
        name: "Music Production",
        tagline: "Turn ideas into finished tracks",
        desc: "Learn to compose, arrange and produce your own music, on your own setup.",
        image: "prog-musicprod.jpg",
        points: [
          "Composition and arrangement",
          "Recording and mixing essentials",
          "Produce finished, releasable tracks",
        ],
      },
    ],
    includedTitle: "Every program includes",
    included: [
      "ABRSM, Rockschool & AMEB exam preparation",
      "Internal exams & progress tracking",
      "Online concerts",
      "Student of the Month recognition",
      "Weekly progress videos",
      "Festivals & competitions",
      "Parent–teacher online meetings",
    ],
  },
  teachers: {
    eyebrow: "Meet the team",
    title: "Teachers who",
    accent: "inspire",
    lede:
      "Degree-holding and internationally certified — patient, flexible, and serious about your progress.",
    items: [
      {
        name: "Ms Jesy",
        role: "Founder · Vocal & Piano",
        note: "Grade 8 ABRSM",
        image: "hero-jesy.png",
        featured: true,
      },
      {
        name: "Mr Matius",
        role: "Flute",
        note: "Music education",
        image: "teacher-matius.png",
        featured: true,
      },
      {
        name: "Ms Paty",
        role: "Jazz Vocal",
        note: "Jazz & expression",
        image: "teacher-paty.png",
        featured: true,
      },
      {
        name: "Ms Ningrum",
        role: "Classical Piano & Viola",
        note: "Piano & viola",
        image: "teacher-ningrum.png",
        featured: true,
      },
      { name: "Ms Grace", role: "Vocal", image: "teacher-grace.png" },
      { name: "Mr Bagas", role: "Vocal", image: "teacher-bagas.png" },
      { name: "Ms Ifa", role: "Piano & Vocal", image: "teacher-ifa.png" },
      { name: "Mr Giri", role: "Guitar", image: "teacher-giri.png" },
      { name: "Ms Mitzy", role: "Vocal & Piano", image: "teacher-mitzy.png" },
      { name: "Ms Tika", role: "Violin", image: "teacher-tika.png" },
      { name: "Ms Vina", role: "Vocal", image: "teacher-vina.png" },
    ],
  },
  pricing: {
    eyebrow: "Lesson fees",
    title: "Simple, transparent",
    accent: "pricing",
    lede:
      "Every plan is paid in advance for one month — four live sessions, booked around your schedule.",
    tabs: [
      { id: "intl", label: "International · USD" },
      { id: "idr", label: "Indonesia · IDR" },
    ],
    intl: {
      plans: [
        {
          tier: "Basic — Grade 4",
          teacher: "Senior Associate Teacher",
          cur: "$",
          amount: "35",
          per: "30 min × 4",
          items: ["Piano", "Vocal", "Guitar", "Violin", "Flute"],
        },
        {
          tier: "Grade 5 — Grade 8",
          teacher: "Senior Associate Teacher",
          cur: "$",
          amount: "45",
          per: "40 min × 4",
          items: ["Piano", "Vocal", "Guitar", "Violin", "Flute"],
          featured: true,
        },
        {
          tier: "All Grades",
          teacher: "With Ms Jesy — owner",
          cur: "$",
          amount: "45",
          per: "30 min × 4",
          items: ["Piano", "Vocal"],
        },
      ],
      homeVisit: {
        tier: "Home Visit",
        teacher: "Taught in English",
        cur: "$",
        amount: "62",
        per: "30 min × 4",
        items: ["Piano", "Vocal"],
      },
    },
    idr: {
      plans: [
        {
          tier: "Basic",
          teacher: "Selected Associate Teacher",
          cur: "Rp",
          amount: "350",
          suffix: "K",
          per: "30 min × 4",
          items: ["Piano / Keyboard", "Vocal", "Free theory class"],
        },
        {
          tier: "Basic · Senior",
          teacher: "Senior Associate Teacher",
          cur: "Rp",
          amount: "500",
          suffix: "K",
          per: "30 min × 4",
          items: [
            "Music Production",
            "Piano / Keyboard",
            "Vocal",
            "Guitar",
            "Violin",
            "Flute",
            "Free theory class",
          ],
          featured: true,
        },
        {
          tier: "All Grades & Ages",
          teacher: "With Ms Jesy — owner",
          cur: "Rp",
          amount: "750",
          suffix: "K",
          per: "30 min × 4",
          items: ["Piano", "Vocal", "Free theory class"],
        },
      ],
      homeVisit: {
        tier: "Home Visit",
        teacher: "Jakarta · Bandung · Surabaya",
        cur: "Rp",
        amount: "1.000",
        suffix: "K",
        per: "month",
        items: ["Piano", "Vocal", "With Senior Teacher"],
      },
    },
    otherFeesLabel: "Other fees",
    otherFees: [
      { label: "Registration", value: "$15 · Rp200.000" },
      { label: "E-book + MP3", value: "Depends on curriculum & grade" },
    ],
    note: "All payments are made in advance for each 1-month period — 4 sessions per month.",
    paymentNote: "International via PayPal · Indonesia via BCA bank transfer.",
  },
  how: {
    eyebrow: "Getting started",
    title: "Start in",
    accent: "three steps",
    steps: [
      {
        title: "Start your free trial",
        text: "Click “Start Free Trial” — or chat us on WhatsApp or email.",
      },
      {
        title: "Schedule your session",
        text: "Book a time with our admin, then complete the trial as planned.",
      },
      {
        title: "Keep the music going",
        text: "After your trial, schedule your regular lessons with our admin.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Feedback",
    title: "Loved by students",
    accent: "& parents",
    lede: "Real words from families learning with us.",
    items: [
      {
        quote:
          "We are very grateful to the LJ tutor team, who are professional and flexible, patiently accommodating Neta's unpredictable schedule. Keep up the great work, LJ — the best online music school I've attended so far.",
        name: "Neta's mom",
        place: "Depok",
      },
      {
        quote:
          "Runa (6th grade) has been taking online vocal lessons with LJ and Ms. Joi to prepare for a competition. Thank you, LJ! The lessons have been incredibly helpful.",
        name: "Runa's mom",
        place: "Kendari, Southeast Sulawesi",
      },
      {
        quote:
          "Thank you, Ms. Jesy, for teaching me with all your heart. Thank you for helping me with my favorite song — I finally nailed it, and I don't feel out of breath while singing anymore.",
        name: "Cindy Chai",
        place: "Medan",
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Questions, answered",
    accent: "honestly",
    lede:
      "Can't find what you need? Our team is one message away on WhatsApp, email or Instagram.",
    items: [
      {
        q: "How much are lesson fees?",
        a: [
          "The full list of fees is available on the Pricing page — international packages in USD and Indonesian packages in IDR, with home-visit rates included.",
        ],
      },
      {
        q: "How can I make a payment?",
        a: [
          "Payment is required before the trial and must be made between the 26th and just before the first session of each month.",
          "BCA — Lucia Jesy Dewinda · 4371286491",
          "PayPal (outside Indonesia) — Lucia Jesy Dewinda @jesydewinda / jesydewinda@gmail.com",
          "Prefer another method? Contact us and we'll sort it out.",
        ],
      },
      {
        q: "Where are you located?",
        a: [
          "We offer both online lessons (worldwide) and home-visit lessons in Bandung, Jakarta and Surabaya, Indonesia.",
        ],
      },
      {
        q: "Who are your teachers?",
        a: [
          "LJ teachers have graduated with a music performance degree or are internationally certified by ABRSM and Rockschool.",
          "Interested in becoming an LJ teacher? Enquire at LJ.musicschool@gmail.com.",
        ],
      },
      {
        q: "Do you teach beginners and all ages?",
        a: [
          "Yes — our plans span from Basic through Grade 8, with an “All Grades & Ages” option taught personally by our owner, Ms Jesy.",
        ],
      },
    ],
  },
  about: {
    eyebrow: "About us",
    title: "A music school",
    accent: "with heart",
    lede:
      "A dedicated team of musicians who believe great teaching is personal — never one-size-fits-all.",
    founderEyebrow: "The founder",
    founderName: "Ms Jesy",
    founderRole: "Vocal & piano specialist · teaching since 2014",
    founderBio: [
      "Jesy began playing piano at four and has spent more than a decade shaping voices and pianists of every age.",
      "She holds Grade 8 ABRSM Classical Piano, Grade 5 ABRSM Classical Singing (distinction) and Theory (distinction), and is currently pursuing the ABRSM Diploma in Music Performance.",
      "She encourages every student toward international exams, festivals and competitions — and more importantly, to fall in love with making music.",
    ],
    credentials: [
      { value: "Age 4", label: "Piano since" },
      { value: "2014", label: "Teaching since" },
      { value: "Grade 8", label: "ABRSM" },
    ],
    missionTitle: "Our mission",
    missionBody:
      "To make world-class music education personal, flexible and joyful — wherever you call home.",
    valuesTitle: "What drives us",
    values: [
      {
        title: "Certified & caring",
        text: "Every teacher holds a music degree or international certification — and teaches with patience and heart.",
      },
      {
        title: "The whole musician",
        text: "Technique, theory, stage presence and confidence, grown together — not just the instrument.",
      },
      {
        title: "Progress you can see",
        text: "Weekly progress videos, exams and online concerts keep families in the loop at every step.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Say hello",
    accent: "— we answer fast",
    lede:
      "Questions, trial scheduling, or help choosing a package? Reach out any way you like.",
    form: {
      name: "Your name",
      email: "Email address",
      subject: "What would you like to learn?",
      message: "Your message",
      submit: "Send via WhatsApp",
      hint: "Submitting opens WhatsApp with your message pre-filled — no account needed.",
    },
    infoTitle: "Direct lines",
    links: [
      { label: "WhatsApp", value: "+62 813-8722-2268" },
      { label: "Email", value: "LJ.musicschool@gmail.com" },
      { label: "Instagram", value: "@luciajesymusicschool" },
      { label: "Home visit", value: "Jakarta · Bandung · Surabaya" },
    ],
  },
  cta: {
    title: "Ready to begin your",
    accent: "musical journey?",
    sub: "Book a free trial today — online from anywhere in the world, or at home in Jakarta, Bandung & Surabaya.",
    primary: "Start Free Trial",
    secondary: "WhatsApp us",
  },
  footer: {
    tagline:
      "Private music lessons — online worldwide, and home visits in Jakarta, Bandung & Surabaya.",
    explore: "Explore",
    contactLabel: "Contact",
    hours: "Hours",
    hoursText: "Online lessons — 24 hours, worldwide. Sessions by appointment.",
    language: "Language",
    rights: "All rights reserved.",
  },
};