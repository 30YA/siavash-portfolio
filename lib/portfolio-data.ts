export type Metric = {
  label: string;
  value: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  stack: string[];
  points: string[];
};

export type ProjectItem = {
  name: string;
  tag: string;
  body: string;
  signal: string;
};

export const contributionWeeks = [
  [0, 1, 1, 2, 0, 3, 1],
  [1, 2, 0, 3, 2, 4, 2],
  [0, 2, 3, 4, 1, 2, 0],
  [2, 4, 3, 2, 0, 1, 3],
  [1, 3, 4, 4, 2, 0, 2],
  [0, 1, 3, 2, 4, 3, 1],
  [2, 2, 4, 3, 1, 0, 4],
  [1, 4, 3, 2, 2, 3, 0],
  [0, 3, 1, 4, 4, 2, 1],
  [2, 4, 2, 1, 3, 4, 2],
  [1, 2, 0, 3, 4, 3, 1],
  [3, 4, 3, 2, 1, 2, 4],
  [0, 1, 2, 4, 3, 1, 2],
  [2, 3, 4, 1, 0, 4, 3],
  [1, 4, 2, 3, 4, 2, 0],
  [3, 2, 1, 4, 2, 3, 4],
  [0, 2, 4, 3, 1, 2, 3],
  [2, 4, 3, 4, 2, 1, 0],
  [1, 3, 2, 0, 4, 3, 2],
  [3, 4, 4, 2, 1, 3, 4],
  [0, 1, 3, 4, 2, 4, 1],
  [2, 4, 3, 1, 3, 2, 0],
  [1, 2, 4, 3, 4, 1, 2],
  [3, 4, 2, 3, 1, 4, 3],
  [0, 3, 4, 2, 4, 3, 1],
  [2, 4, 3, 1, 2, 4, 0],
  [1, 3, 2, 4, 3, 1, 2],
  [3, 4, 1, 2, 4, 3, 4],
  [0, 2, 3, 4, 1, 2, 3],
  [2, 4, 4, 3, 2, 1, 0],
  [1, 3, 2, 4, 3, 4, 2],
  [3, 4, 1, 2, 4, 3, 1],
  [0, 1, 3, 4, 2, 4, 3],
  [2, 4, 2, 3, 1, 2, 0],
  [1, 3, 4, 2, 4, 3, 2],
  [3, 4, 3, 1, 2, 4, 3],
  [0, 2, 4, 3, 4, 1, 2],
  [2, 4, 3, 2, 1, 3, 0],
  [1, 3, 4, 4, 2, 1, 3],
  [3, 4, 2, 1, 4, 3, 2],
  [0, 2, 3, 4, 3, 2, 1],
  [2, 4, 4, 3, 1, 0, 3],
  [1, 3, 2, 4, 2, 3, 4],
  [3, 4, 1, 2, 4, 3, 2],
  [0, 1, 3, 4, 3, 2, 4],
  [2, 4, 2, 1, 3, 4, 0],
  [1, 3, 4, 2, 4, 3, 1],
  [3, 4, 3, 1, 2, 4, 2],
  [0, 2, 4, 3, 4, 1, 3],
  [2, 4, 3, 2, 1, 3, 0],
  [1, 3, 4, 4, 2, 1, 3],
  [3, 4, 2, 1, 4, 3, 2],
];

export const metrics: Metric[] = [
  { label: "active users impacted", value: "5M+" },
  { label: "frontend focus", value: "React" },
  { label: "current role", value: "DGShahr" },
  { label: "core mode", value: "Ship" },
];

export const experience: ExperienceItem[] = [
  {
    company: "DGShahr / Witro / Naqshava",
    role: "Front-end Developer",
    period: "Mar 2024 - Present",
    stack: ["Next.js", "React", "TypeScript", "RTK Query", "MUI"],
    points: [
      "Redesigned and optimized seller onboarding for a platform with more than 5,000,000 active users.",
      "Owned the Warehousing module for tracking goods entering and leaving DGShahr's central warehouse.",
      "Led UI Kit work, extending internal components such as TimePicker and Menu.",
      "Delivered Vazin Loan, an online loan application flow for Bank Shahr.",
    ],
  },
  {
    company: "E-commerce / Social Commerce Platform",
    role: "Front-end Programmer",
    period: "Nov 2022 - Feb 2024",
    stack: ["Next.js", "Zustand", "SSR", "ISR", "SEO"],
    points: [
      "Refactored legacy codebases with Factory and Compound Component patterns.",
      "Built high-impact product sync, vendor dashboard, Instagram integration and multi-step forms.",
      "Improved performance with CDNs, lazy loading and caching for faster load times.",
    ],
  },
  {
    company: "Naharekari / Naqshava",
    role: "Freelance Front-end Developer",
    period: "Aug 2022 - Nov 2022",
    stack: ["Leaflet.js", "Neshan API", "Maps", "Performance"],
    points: [
      "Built interactive map features with Leaflet.js and Neshan API.",
      "Handled large geospatial datasets and optimized rendering performance.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    name: "Seller Onboarding",
    tag: "growth flow",
    body: "A cleaner sign-up journey for sellers on a large-scale commerce platform.",
    signal: "+ usability",
  },
  {
    name: "Warehousing Module",
    tag: "operations",
    body: "Inventory movement tracking for DGShahr's central warehouse.",
    signal: "- manual errors",
  },
  {
    name: "Vazin Loan",
    tag: "fintech",
    body: "Full online loan application, verification and tracking experience.",
    signal: "Bank Shahr",
  },
  {
    name: "Internal UI Kit",
    tag: "design system",
    body: "Reusable components, bug fixes and performance polish for product teams.",
    signal: "TimePicker",
  },
];

export const skills = [
  "TypeScript",
  "JavaScript",
  "React.js",
  "Next.js",
  "Vue.js",
  "Nuxt.js",
  "Redux Toolkit",
  "RTK Query",
  "Zustand",
  "Tailwind CSS",
  "SASS",
  "MUI",
  "Ant Design",
  "Shadcn UI",
  "SSR",
  "ISR",
  "SSG",
  "PWA",
  "Git",
  "Figma",
  "Postman",
];
