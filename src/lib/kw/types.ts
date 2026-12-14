export type KwSection = {
  h2: string;
  p: string[];
  bullets?: string[];
  steps?: string[];
};

export type KwFaq = { q: string; a: string };

export type KwPage = {
  slug: string;
  nav: string;
  title: string; // <title> (without brand)
  description: string;
  h1: string;
  intro: string;
  sections: KwSection[];
  faq: KwFaq[];
};

export type KwSite = {
  id: string;
  host: string; // canonical host
  aliases: string[]; // other hosts that should serve this site
  brand: string;
  brandShort: string;
  tagline: string;
  keyword: string;
  theme: {
    primary: string;
    primaryDark: string;
    accent: string;
    bg: string;
    surface: string;
    text: string;
    heading: "serif" | "sans";
    hero: "split" | "center" | "band";
    radius: number;
  };
  home: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    highlights: string[];
    intro: KwSection[];
    steps: { title: string; text: string }[];
    faq: KwFaq[];
  };
  pages: KwPage[];
};

export type KwPost = {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  date: string; // YYYY-MM-DD
  html: string;
};
