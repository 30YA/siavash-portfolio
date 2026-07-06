import {
  ArrowUpRight,
  Braces,
  Code2,
  GitBranch,
  Layers3,
  Link,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";

const contributionWeeks = [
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

const metrics = [
  { label: "active users impacted", value: "5M+" },
  { label: "frontend focus", value: "React" },
  { label: "current role", value: "DGShahr" },
  { label: "core mode", value: "Ship" },
];

const experience = [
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

const projects = [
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

const skills = [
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

function ContributionGrid() {
  return (
    <div className="overflow-hidden rounded-lg border border-[#30363d] bg-[#0d1117]/80 p-4 shadow-2xl shadow-emerald-950/30">
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#30363d] pb-3 text-xs text-[#8b949e]">
        <span>siavash@portfolio:~/contributions</span>
        <span className="text-[#39d353]">1,247 commits</span>
      </div>
      <div className="flex gap-[5px] overflow-hidden">
        {contributionWeeks.map((week, weekIndex) => (
          <div className="grid shrink-0 grid-rows-7 gap-[5px]" key={weekIndex}>
            {week.map((level, dayIndex) => (
              <span
                aria-label={`Contribution level ${level}`}
                className="h-3 w-3 rounded-[3px] border border-black/20 transition-transform duration-200 hover:scale-150"
                data-level={level}
                key={`${weekIndex}-${dayIndex}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between text-[11px] text-[#8b949e]">
        <span>Less</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((level) => (
            <span
              className="h-3 w-3 rounded-[3px] border border-black/20"
              data-level={level}
              key={level}
            />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-7 flex items-end justify-between gap-5">
      <div>
        <p className="mb-2 text-xs uppercase tracking-[0.28em] text-[#39d353]">
          {kicker}
        </p>
        <h2 className="text-2xl font-semibold text-[#f0f6fc] sm:text-3xl">
          {title}
        </h2>
      </div>
      <div className="hidden h-px flex-1 bg-gradient-to-r from-[#30363d] to-transparent sm:block" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#010409] text-[#c9d1d9]">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(48,54,61,0.26)_1px,transparent_1px),linear-gradient(90deg,rgba(48,54,61,0.26)_1px,transparent_1px)] bg-[size:44px_44px] opacity-30" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,rgba(46,160,67,0.18),transparent_58%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-4 border-b border-[#30363d] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg border border-[#30363d] bg-[#0d1117] text-[#39d353]">
              <Terminal size={20} />
            </span>
            <div>
              <p className="text-sm text-[#8b949e]">portfolio.init()</p>
              <p className="font-semibold text-[#f0f6fc]">Siavash Aghazadeh</p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-2 text-sm text-[#8b949e]">
            <a className="nav-link" href="#work">
              work
            </a>
            <a className="nav-link" href="#projects">
              projects
            </a>
            <a className="nav-link" href="#stack">
              stack
            </a>
            <a className="nav-link" href="mailto:siavash.aghazadeh@gmail.com">
              contact
            </a>
          </nav>
        </header>

        <section className="flex flex-col w-full min-h-[calc(100vh-116px)] items-center gap-8 pb-16">
          <div className="w-full">
            <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-[#238636]/50 bg-[#0d1117] px-3 py-2 text-xs text-[#39d353] shadow-lg shadow-emerald-950/20">
              <Sparkles size={14} />
              Front-end Developer based in Tehran
            </div>
            <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] text-[#f0f6fc] sm:text-6xl lg:text-7xl">
              Building fast, scalable interfaces with a clean developer pulse.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#8b949e] sm:text-lg">
              I turn product complexity into crisp React and Next.js
              experiences: onboarding flows, dashboards, design systems, fintech
              journeys and performance-focused commerce UI.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {metrics.map((metric) => (
                <div
                  className="rounded-lg border border-[#30363d] bg-[#0d1117]/80 p-4"
                  key={metric.label}
                >
                  <p className="text-xl font-semibold text-[#f0f6fc]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[11px] uppercase leading-5 tracking-[0.18em] text-[#8b949e]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="primary-action"
                href="mailto:siavash.aghazadeh@gmail.com"
              >
                <Mail size={16} />
                Hire me
              </a>
              <a
                className="secondary-action"
                href="https://github.com/YA"
                rel="noreferrer"
                target="_blank"
              >
                <GitBranch size={16} />
                GitHub
              </a>
              <a
                className="secondary-action"
                href="https://linkedin.com/in/siavash-aghazadeh"
                rel="noreferrer"
                target="_blank"
              >
                <Link size={16} />
                LinkedIn
              </a>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-lg border border-[#30363d] bg-[#0d1117] shadow-2xl shadow-emerald-950/30">
              <div className="flex items-center gap-2 border-b border-[#30363d] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff7b72]" />
                <span className="h-3 w-3 rounded-full bg-[#d29922]" />
                <span className="h-3 w-3 rounded-full bg-[#3fb950]" />
                <span className="ml-3 text-xs text-[#8b949e]">profile.ts</span>
              </div>
              <pre className="overflow-x-auto p-5 text-sm leading-7 text-[#c9d1d9]">
                <code>{`const siavash = {
  role: "Front-end Developer",
  tools: ["React", "Next.js", "TypeScript"],
  strengths: [
    "performance",
    "design systems",
    "clean architecture"
  ],
  shipping: true
};`}</code>
              </pre>
            </div>
            <ContributionGrid />
          </div>
        </section>

        <section className="py-16" id="work">
          <SectionHeading
            kicker="git log --experience"
            title="Work that shipped"
          />
          <div className="space-y-5">
            {experience.map((item) => (
              <article
                className="group rounded-lg border border-[#30363d] bg-[#0d1117]/78 p-5 transition duration-300 hover:border-[#39d353]/60 hover:bg-[#0d1117]"
                key={item.company}
              >
                <div className="grid gap-5 lg:grid-cols-[0.9fr_1.5fr]">
                  <div>
                    <p className="text-sm text-[#39d353]">{item.period}</p>
                    <h3 className="mt-2 text-xl font-semibold text-[#f0f6fc]">
                      {item.role}
                    </h3>
                    <p className="mt-2 text-[#8b949e]">{item.company}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.stack.map((tech) => (
                        <span className="tech-chip" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ul className="space-y-3 text-sm leading-7 text-[#c9d1d9]">
                    {item.points.map((point) => (
                      <li className="flex gap-3" key={point}>
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[#39d353]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="py-16" id="projects">
          <SectionHeading
            kicker="selected commits"
            title="Project highlights"
          />
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <article
                className="group rounded-lg border border-[#30363d] bg-[#0d1117]/78 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#39d353]/60"
                key={project.name}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-lg border border-[#30363d] bg-[#010409] text-[#39d353]">
                    <Layers3 size={19} />
                  </div>
                  <span className="rounded-md border border-[#30363d] px-2 py-1 text-xs text-[#8b949e]">
                    {project.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[#f0f6fc]">
                  {project.name}
                </h3>
                <p className="mt-3 min-h-16 text-sm leading-7 text-[#8b949e]">
                  {project.body}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#30363d] pt-4 text-sm">
                  <span className="text-[#39d353]">{project.signal}</span>
                  <ArrowUpRight
                    className="text-[#8b949e] transition group-hover:text-[#39d353]"
                    size={17}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="grid gap-8 py-16 lg:grid-cols-[0.9fr_1.1fr]"
          id="stack"
        >
          <div>
            <SectionHeading kicker="package.json" title="Stack and values" />
            <div className="rounded-lg border border-[#30363d] bg-[#0d1117]/78 p-5">
              <div className="mb-5 flex items-center gap-3 text-[#f0f6fc]">
                <Code2 className="text-[#39d353]" size={20} />
                <span>Modern frontend with product instincts</span>
              </div>
              <p className="text-sm leading-7 text-[#8b949e]">
                Hands-on with React, Next.js, TypeScript and scalable UI
                architecture. Focused on SSR, SSG, frontend performance metrics,
                maintainable code and collaboration with backend teams.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm text-[#8b949e]">
                <MapPin size={16} />
                Tehran, Iran
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-[#30363d] bg-[#0d1117]/78 p-5">
            <div className="mb-5 flex items-center gap-3 text-[#f0f6fc]">
              <Braces className="text-[#39d353]" size={20} />
              <span>Skills registry</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span className="skill-pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <footer className="border-t border-[#30363d] py-8 text-sm text-[#8b949e]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>Designed as a developer portfolio for Siavash Aghazadeh.</p>
            <p className="text-[#39d353]">npm run build --production</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
