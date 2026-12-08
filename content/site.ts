// ─────────────────────────────────────────────────────────────
//  All the words on the site live here. Edit freely.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "diksha",
  fullName: "Diksha Matia",
  email: "diksha39matia@gmail.com",
  year: 2026, // copyright year in the footer
  tagline: "a growth marketer/storyteller/builder with a scientist's brain.",
  metaDescription:
    "meet Diksha Matia. a growth and marketing professional who turns campaigns, content and insights into revenue.",

  // Hero photo: drop a cut-out PNG (transparent background) at public/diksha.png
  // and set this to "/diksha.png". Leave null to show the placeholder.
  heroPhoto: null as string | null,

  quote: {
    text: "i went from studying toxins to studying audiences. turns out both react to the right formula.",
    by: "me, a former lab coat",
  },

  pitch: {
    title: ["i make the", "numbers move"],
    body: [
      "₹4.5 Cr+ in annual revenue. 32% year-on-year growth across 50+ institutional clients. 15+ campaigns, 11+ cities, and one ai product i built and shipped myself.",
      "give me a market, an audience and a target. i'll find the story that gets them there.",
    ],
    cta: "let's grow something",
  },

  skills: [
    "growth marketing",
    "campaigns",
    "business development",
    "content",
    "market research",
    "consumer insights",
    "partnerships",
    "social media",
  ],

  workTitle: ["work i'm proud", "to put my name on."],

  faqTitle: "before you ask...",
  faq: [
    {
      q: "when can you start?",
      a: "now. i'm doing my PGP in technology & business management at masters' union, and i'm hungry for the next challenge.",
    },
    {
      q: "how long have you been doing this?",
      a: "2+ years in growth, sales and marketing. before that, a lab coat and an M.Sc. in zoology.",
    },
    {
      q: "who shouldn't work with you?",
      a: "anyone who wants campaigns without data, or data without a story. i need both.",
    },
    {
      q: "how do i get your best work?",
      a: "a clear target, honest feedback and a number to chase. then watch me beat it.",
    },
    { q: "what's your superpower?", a: "a scientist's patience + a salesperson's hustle." },
    {
      q: "what are you still working on?",
      a: "sitting still. i ran a whole choreography festival in college and haven't stopped moving since.",
    },
  ],

  closer: {
    scribble: "let's grow something", // repeated handwritten line
    words: ["let's", "grow", "something", "big"], // big red words on top
  },

  footer: {
    line: "i'm even better on a call.",
    sayHi: "say hi at",
    madeWith: "made with chai and too many tabs",
    giant: "stay curious",
  },

  socials: [
    { label: "linkedin", href: "https://www.linkedin.com/in/diksha-matia" },
    { label: "mail", href: "mailto:diksha39matia@gmail.com" },
    { label: "speakcoach.live", href: "https://speakcoach.live/" },
  ],

  about: {
    intro: [
      "i'm a growth & marketing professional with 2+ years across campaigns, content, audience research and business growth.",
      "i started in science: a B.Sc. in life sciences from hansraj college and an M.Sc. in zoology from maharaja sayajirao university, where i won 1st and 2nd place at national research conferences. then i worked at dabur research foundation, writing SOPs and cutting equipment turnaround time by 67%.",
      "turns out the thing i loved most was figuring out why people do what they do. so i moved into growth. at grand slam fitness i generated ₹4.5 Cr+ in annual revenue, grew the portfolio 32% year on year and took the brand to 11+ cities.",
      "now i'm doing my PGP in technology & business management at masters' union, and building things on the side, like speakcoach.live.",
    ],
    experience: [
      {
        role: "business development executive, sales & marketing",
        org: "grand slam fitness",
        when: "jan '24 – jun '26 · noida",
      },
      {
        role: "deputy head, test item control unit",
        org: "dabur research foundation",
        when: "jun '23 – jan '24 · delhi",
      },
      { role: "content intern", org: "dr microbiologist", when: "2021" },
      { role: "social media intern", org: "eprise trends", when: "2020" },
      { role: "marketing intern", org: "writm", when: "2019" },
    ],
    education: [
      {
        what: "PGP in technology & business management",
        where: "masters' union, gurugram",
        when: "2026 – present",
        note: "core member, moderator committee · startup weekend 1st runner-up",
      },
      {
        what: "M.Sc. zoology (minor: toxicology)",
        where: "maharaja sayajirao university, vadodara",
        when: "2021 – 2023",
        note: "1st & 2nd position, national research conferences",
      },
      {
        what: "B.Sc. life sciences",
        where: "hansraj college, delhi university",
        when: "2018 – 2021",
        note: "general secretary, terpsichorean choreography society",
      },
    ],
    wins: [
      "national finalist, ISB consulting consortium (out of 3,798 teams)",
      "1st place, research presentation, national conference on biotechnology in drug delivery",
      "2nd place, research presentation, national symposium on pharmaceutical technologies",
      "startup weekend 1st runner-up, masters' union",
      "secured ₹35K in sponsorships and ran a festival with 25+ stakeholders as general secretary of terpsichorean",
    ],
  },
};

export type Project = {
  slug: string;
  title: string;
  card: string; // short caption on the homepage card
  year: string;
  role: string;
  summary: string;
  sections: { heading: string; body: string }[];
  link?: { label: string; href: string };
  image?: string; // optional: /work/<slug>.jpg in public/
};

export const projects: Project[] = [
  {
    slug: "grand-slam-fitness",
    title: "₹4.5 cr and counting",
    card: "₹4.5 Cr+ a year in revenue and 50+ institutional clients.",
    year: "2024 – 2026",
    role: "business development, sales & marketing · grand slam fitness",
    summary:
      "two and a half years growing a fitness equipment business: new accounts, new cities, and campaigns that brought in qualified leads.",
    sections: [
      {
        heading: "the growth",
        body: "generated ₹4.5 Cr+ in annual revenue and 32% year-on-year growth by building partnerships across 50+ institutional clients. expanded into 11+ cities by finding the right customer segments in each region.",
      },
      {
        heading: "the marketing",
        body: "ran 15+ targeted campaigns built on customer insights, created brochures and presentations that turned product specs into customer benefits, and built content themes and social calendars to keep the brand consistent.",
      },
      {
        heading: "the results",
        body: "conversions up 18%. product adoption up 25% through quarterly reviews with global OEM partners. 20+ enterprise opportunities from representing the company at 6 national conferences.",
      },
    ],
  },
  {
    slug: "speakcoach-live",
    title: "speakcoach.live",
    card: "i built an AI public speaking coach. it's live.",
    year: "2026",
    role: "founder · product, build, launch",
    summary:
      "an AI-powered public speaking platform that lets you practise real scenarios and get feedback on how you actually sound.",
    sections: [
      {
        heading: "the idea",
        body: "most people practise speaking in their head and hope for the best. speakcoach gives you a realistic scenario to rehearse and an honest coach that listens.",
      },
      {
        heading: "what it does",
        body: "scenario-based practice, AI feedback across 7+ speaking metrics, personalised suggestions on what to improve and progress tracking over time.",
      },
      {
        heading: "where it is",
        body: "conceptualised, built and launched. it's live right now, go try it.",
      },
    ],
    link: { label: "visit speakcoach.live", href: "https://speakcoach.live/" },
  },
  {
    slug: "ai-content-automation",
    title: "the content robot",
    card: "an n8n workflow that researches and drafts content on its own.",
    year: "2026",
    role: "automation · n8n",
    summary: "a research-to-content pipeline that does the boring parts so the writing can be the fun part.",
    sections: [
      {
        heading: "the problem",
        body: "finding sources, pulling images and checking you haven't covered something before eats most of the time that should go into writing.",
      },
      {
        heading: "the build",
        body: "an n8n workflow that pulls public RSS feeds, searches for images, removes duplicates and sends structured, AI-assisted drafts straight to gmail.",
      },
      {
        heading: "the result",
        body: "ready-to-edit drafts that arrive on their own, instead of a blank page.",
      },
    ],
  },
  {
    slug: "dropshipping-challenge",
    title: "the dropshipping dare",
    card: "₹107.8K in sales from a store i built from scratch.",
    year: "2026",
    role: "founder · sourcing, pricing, online sales",
    summary: "a challenge to build and scale an online store from zero.",
    sections: [
      { heading: "the dare", body: "start a dropshipping business from nothing and see how far it goes." },
      {
        heading: "what i did",
        body: "picked and sourced the products, set the pricing, and kept tuning the store and the online sales funnel.",
      },
      { heading: "what happened", body: "₹107.8K in revenue." },
    ],
  },
  {
    slug: "content-and-social",
    title: "content people read",
    card: "100+ posts and articles. engagement up every time.",
    year: "2019 – 2021",
    role: "content, social media & marketing internships",
    summary: "three internships where i learned that good content is equal parts research and rhythm.",
    sections: [
      {
        heading: "dr microbiologist",
        body: "wrote 40+ research-backed healthcare articles and optimised them for search. audience engagement up 20%.",
      },
      {
        heading: "eprise trends",
        body: "planned and scheduled 60+ social media posts with platform-specific content calendars. engagement up 18% through performance analysis.",
      },
      {
        heading: "writm",
        body: "wrote targeted campaign content and sharpened the messaging. campaign reach up 25% and user sign-ups up 20%.",
      },
    ],
  },
];

export const navLinks = [
  { label: "home", href: "/" },
  { label: "work", href: "/work" },
  { label: "about", href: "/about" },
];
