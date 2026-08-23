export const profile = {
  name: "Popoola Stephen",
  role: "FullStack Engineer (BE Heavy)",
  location: "Lagos, Nigeria",
  email: "popoolastephen19@gmail.com",
  phone: "+2348065893230",
  github: "https://github.com/steph-ayo",
  cv: "https://docs.google.com/document/d/1tuNQif25ls1fvtE8N7gf6aJhdBarx5IXtYRwvhtdJXU/edit?usp=sharing",
  linkedin: "https://www.linkedin.com/in/stephen-popoola-b90990233/",
  summary:
    "I build REST APIs, real-time operations dashboards with Reactjs, Typescript and ASP.NET Core",
};

export const stack = {
  backend: [
    "C#",
    "ASP.NET Core",
    "Entity Framework Core",
    "PostgreSQL",
    "REST APIs",
    "JWT Auth",
    "Dapper",
  ],
  frontend: ["React.js", "TypeScript", "Next.js", "Tailwind CSS"],
  tools: ["Git", "Docker", "Firebase / Firestore", "MySQL"],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    company: "Leadway",
    role: "Technical Analyst — Software Engineering & Automation (NYSC)",
    period: "July 2025 — June 2026",
    location: "IT & Health departments, Lagos",
    points: [
      "Built a real-time medication request dashboard (React.js, Firebase, Firestore) to manage reporting and record tracking across telemedicine, pharmacy benefits, and billing teams, cutting turnaround time by 70%.",
      "Developed API-driven workflow integrations and CRUD-based operational tracking systems with ASP.NET Core and REST APIs, connecting claims and provider management data across internal tools.",
      "Tested and validated digital systems, bots, and automated workflows pre-deployment, improving operational integrity across health operations.",
      "Analyzed workflows in claims, provider management, and pharmacy benefits; authored PRDs and rapidly prototyped automation with low-code tools to validate feasibility before implementation.",
    ],
    tech: [
      "React.js",
      "ASP.NET Core",
      "C#",
      "PostgreSQL",
      "EF Core",
      "Firebase",
      "JWT",
      "REST APIs",
    ],
  },
  {
    company: "Pedagogic Hub",
    role: "Frontend Engineer",
    period: "November 2024 — May 2025",
    location: "Lagos",
    points: [
      "Led frontend development of Pedagogic Hub's platform, covering course/program catalogs, tutor request flows, and multi-step enrollment forms.",
      "Built reusable, component-driven UI across service categories (academics, tech skills, test prep, languages, music) to keep visual and interaction patterns consistent site-wide.",
      "Implemented fully responsive layouts optimized for mobile and desktop, supporting a platform serving 1,000+ students and 500+ tutors.",
      "Collaborated to debug and refine frontend architecture, resolving UI and state bugs to improve platform stability.",
    ],
    tech: ["React.js", "Next.js", "Tailwind CSS", "JavaScript"],
  },
];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  tech: string[];
  category: "Backend" | "Full-Stack";
  link?: string;
  repo?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    id: "articles-api",
    name: "Articles & Books Publishing Workflow API",
    tagline: "RESTful API for editorial submission-to-publish pipelines",
    description:
      "A REST API modeling a publishing workflow — authors submit drafts, editors review, pieces move through states to publication. Built directly on raw SQL with Dapper to stay close to query performance and schema design before abstracting; migration to EF Core is in progress.",
    role: "Designed the schema, wrote the data access layer, and built the API end to end.",
    tech: ["C#", "ASP.NET Core", "Dapper", "Raw SQL", "PostgreSQL"],
    category: "Backend",
    status: "In progress",
    repo: "https://github.com/steph-ayo/Articles-Books-Publishing-API",
  },
  {
    id: "choir-system",
    name: "Choir Management & Coordination System",
    tagline:
      "Domain-modeled system for scheduling, attendance, and coordination",
    description:
      "A full production-style system for managing a choir's members, rehearsal scheduling, and attendance — built to demonstrate real domain modeling, not just CRUD. ASP.NET Core and EF Core on the backend, PostgreSQL for storage, React on the frontend.",
    role: "Designed the domain model and backend architecture; built the frontend end to end.",
    tech: [
      "ASP.NET Core",
      "EF Core",
      "PostgreSQL",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    category: "Full-Stack",
    status: "In progress",
    repo: "https://github.com/steph-ayo",
  },
  {
    id: "telemedrx",
    name: "TelemedRx Dashboard",
    tagline: "Real-time medication request tracking, Leadway Health",
    description:
      "A live operations dashboard connecting telemedicine, pharmacy benefits, and billing teams around medication requests, replacing manual cross-team reporting and cutting turnaround time by 70%. Shipped and in production use at Leadway.",
    role: "Built the dashboard and the reporting logic behind it.",
    tech: ["React.js", "Firebase", "Firestore"],
    category: "Full-Stack",
    status: "In production",
    repo: "https://github.com/steph-ayo/TelemedRx",
    link: "https://telemedrx.vercel.app/",
  },
  {
    id: "zealify",
    name: "Zealify",
    tagline: "Frontend e-commerce store with Paystack checkout",
    description:
      "A frontend-only storefront integrating Paystack for payments — built to learn where client-side payment flows fall short on security. Next step is productionizing it with Vercel serverless functions and Supabase to move payment verification server-side.",
    role: "Built the storefront and payment integration; currently backend-izing the checkout flow.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Paystack API"],
    category: "Full-Stack",
    status: "In production",
    repo: "https://github.com/steph-ayo/zea.lify",
    link: "https://zealifystore.vercel.app/",
  },
];
