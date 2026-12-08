// ─────────────────────────────────────────────────────────────
//  All the words on the site live here. Edit freely.
//  Anything marked TODO is placeholder copy for Diksha to replace.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "diksha",
  fullName: "Diksha", // TODO: add surname
  email: "hello@diksha.com", // TODO: real email
  year: 2026, // copyright year in the footer
  tagline: "a designer/storyteller/maker who refuses to be boring.", // TODO
  metaDescription:
    "meet Diksha. a designer, storyteller and maker who refuses to be boring.",

  // Hero photo: drop a cut-out PNG (transparent background) at public/diksha.png
  // and set this to "/diksha.png". Leave null to show the placeholder.
  heroPhoto: null as string | null,

  quote: {
    // TODO: a real line someone said about Diksha
    text: "she walks in with a sketchbook and walks out with a whole new brand. honestly, a little scary.",
    by: "a very surprised client",
  },

  pitch: {
    title: ["i make ideas", "impossible to ignore"],
    body: [
      "i've turned messy briefs into brands people actually remember. i've rewritten launches the night before and made them better. i've designed things that got screenshotted, shared and stolen (flattering).",
      "big team, tiny team, no team. i'll show up and make it good.",
    ],
    cta: "let's build something",
  },

  skills: [
    "brand design",
    "storytelling",
    "art direction",
    "social media",
    "content strategy",
    "illustration",
    "campaigns",
    "ux writing",
  ],

  workTitle: ["work i can't", "stop talking about."],

  faqTitle: "questions, answered...",
  faq: [
    { q: "when can you start?", a: "the moment you hit send." },
    {
      q: "how long have you been doing this?",
      a: "long enough to know the rules, fresh enough to happily break them.",
    },
    {
      q: "who shouldn't work with you?",
      a: "anyone who wants 'make it pop' and nothing else. i ask a lot of why's, and i'll push back when it matters.",
    },
    {
      q: "how do i get your best work?",
      a: "give me a real problem, honest feedback and a little room to run. i'll come back with more than you asked for.",
    },
    { q: "what's your superpower?", a: "curiosity + stubbornness." },
    {
      q: "what are you still working on?",
      a: "saying no to side projects. i currently have eleven. it's fine. it's fine.",
    },
  ],

  closer: {
    scribble: "let's make something", // repeated handwritten line
    words: ["let's", "make", "something", "loud"], // big red words on top
  },

  footer: {
    line: "i'm even more fun over coffee.",
    sayHi: "say hi at",
    madeWith: "made with chai and too many tabs",
    giant: "stay curious",
  },

  // TODO: real profile links
  socials: [
    { label: "linkedin", href: "https://www.linkedin.com/" },
    { label: "instagram", href: "https://www.instagram.com/" },
    { label: "behance", href: "https://www.behance.net/" },
    { label: "mail", href: "mailto:hello@diksha.com" },
    { label: "substack", href: "https://substack.com/" },
    { label: "pinterest", href: "https://www.pinterest.com/" },
  ],
};

export type Project = {
  slug: string;
  title: string;
  card: string; // short caption on the homepage card
  year: string;
  role: string;
  summary: string;
  sections: { heading: string; body: string }[];
  image?: string; // optional: /work/<slug>.jpg in public/
};

// TODO: replace with Diksha's real projects
export const projects: Project[] = [
  {
    slug: "rebrand-in-a-week",
    title: "rebrand in a week",
    card: "a whole new identity, start to finish, in seven days.",
    year: "2026",
    role: "brand design, art direction",
    summary:
      "a local café needed to look like the place everyone already loved. we had one week before the reopening.",
    sections: [
      { heading: "the brief", body: "placeholder: what the client needed and why it mattered." },
      { heading: "what i did", body: "placeholder: the process, the ideas that died, the one that won." },
      { heading: "what happened", body: "placeholder: results, numbers, kind words." },
    ],
  },
  {
    slug: "launch-campaign",
    title: "launch campaign",
    card: "the launch nobody scrolled past.",
    year: "2025",
    role: "campaign, copy, social",
    summary: "a product launch that needed noise on a budget of almost nothing.",
    sections: [
      { heading: "the brief", body: "placeholder." },
      { heading: "what i did", body: "placeholder." },
      { heading: "what happened", body: "placeholder." },
    ],
  },
  {
    slug: "zine-series",
    title: "the zine series",
    card: "twelve tiny zines, one big idea.",
    year: "2025",
    role: "illustration, storytelling",
    summary: "a personal project that turned into a client magnet.",
    sections: [
      { heading: "the idea", body: "placeholder." },
      { heading: "making it", body: "placeholder." },
      { heading: "what happened", body: "placeholder." },
    ],
  },
  {
    slug: "newsletter-glowup",
    title: "newsletter glow-up",
    card: "i turned a boring newsletter into a comic.",
    year: "2024",
    role: "content strategy, design",
    summary: "open rates were sleeping. we woke them up.",
    sections: [
      { heading: "the brief", body: "placeholder." },
      { heading: "what i did", body: "placeholder." },
      { heading: "what happened", body: "placeholder." },
    ],
  },
];

export const navLinks = [
  { label: "home", href: "/" },
  { label: "work", href: "/work" },
  { label: "about", href: "/about" },
  { label: "playground", href: "/playground" },
];
