export const site = {
  url: "https://pyrexx.vercel.app",
  name: "Clifford Sesugh Bulya",
  alias: "Pyrexx",
  role: "Forward Deployed Engineer · AI/ML & Full-Stack",
  title:
    "Clifford Sesugh Bulya (Pyrexx) | Forward Deployed Engineer, AI/ML & Full-Stack Developer",
  description:
    "Forward Deployed Engineer and AI/ML full-stack developer in Abuja, Nigeria (remote worldwide). Websites, multi-tenant SaaS, voice AI agents, LLM automation and ML systems. Founder of PyrexxAI.",
  email: "gamboclifford11@gmail.com",
  phone: "+2348161391301",
  phoneDisplay: "+234 816 139 1301",
  location: "Abuja, Nigeria",
  timezone: "GMT+1",
  github: "https://github.com/Pyrex611",
  company: "https://pyrexxai.com",
  resume: "/Clifford_Sesugh_Bulya_Resume.pdf",
  resumeName: "Clifford_Sesugh_Bulya_Resume.pdf",
} as const;

export const mailto = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export const stack = [
  "Python",
  "TypeScript",
  "Next.js",
  "React",
  "PostgreSQL",
  "Supabase",
  "PyTorch",
  "TensorFlow",
  "Hugging Face",
  "Retell AI",
  "ElevenLabs",
  "AWS",
  "Google Cloud",
  "Vercel",
  "Docker",
  "n8n",
  "MCP",
] as const;

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  live?: string;
  code?: string;
  extra?: { label: string; href: string }[];
  featured?: boolean;
  art?: "voice" | "email";
  wide?: boolean;
};

export const projects: Project[] = [
  {
    slug: "pyrexxai",
    name: "PyrexxAI",
    category: "Founder product · Voice AI + SaaS",
    description:
      "AI voice receptionist platform for medspas, dental clinics and therapy groups. A multi-tenant dashboard provisions Retell AI agents from payment webhooks, paired with a healthcare CRM that keeps every patient conversation in one place.",
    stack: ["Next.js", "TypeScript", "Supabase", "Retell AI", "Dodo Payments"],
    live: "https://pyrexxai.com",
    code: "https://github.com/PyrexxAI/pyrexx-dashboard",
    extra: [
      { label: "Dashboard", href: "https://app.pyrexxai.com" },
      { label: "CRM", href: "https://crm.pyrexxai.com" },
    ],
    featured: true,
    art: "voice",
  },
  {
    slug: "midas",
    name: "Midas",
    category: "AI infrastructure · Email + MCP",
    description:
      "Deliverability-first cold email and newsletter infrastructure: multi-mailbox rotation with bounded 5-send pacing, AI reply agents, Shadow-DOM newsletter embeds and a native MCP server exposing 38 tools to LLM clients.",
    stack: ["Next.js", "PostgreSQL", "MCP", "Clerk", "Mailgun", "Resend"],
    live: "https://midas.pyrexxai.com",
    code: "https://github.com/Pyrex611/Midas",
    extra: [{ label: "Docs", href: "https://midas.pyrexxai.com/docs" }],
    featured: true,
    art: "email",
  },
  {
    slug: "pyro",
    name: "Pyro",
    category: "Lead engine · Data pipeline",
    description:
      "Healthcare lead engine that discovers clinics from the NPPES registry and enrichment providers, deduplicates with field-level provenance, scores commercial fit 0–100 and exports auditable lead batches.",
    stack: ["Next.js", "Neon Postgres", "NPPES", "Apify", "SSE"],
    live: "https://pyro-theta.vercel.app",
    code: "https://github.com/Pyrex611/Pyro",
  },
  {
    slug: "jays-bistro",
    name: "Jay's Bistro",
    category: "Client product · E-commerce",
    description:
      "Mobile-first ordering platform for 64 dishes with Paystack and WhatsApp checkout, expiring invoices that become receipts, and a role-aware merchant console for staff, accountants and managers.",
    stack: ["React 19", "Vite", "Supabase", "Paystack", "Vercel Functions"],
    live: "https://jays-bistro.vercel.app",
    code: "https://github.com/Pyrex611/jays-bistro",
  },
  {
    slug: "wazobia",
    name: "Wazobia",
    category: "AI translation · Speech",
    description:
      "Dialogue-based speech-to-speech translator for three Nigerian languages, built on Whisper, Deepgram and NLLB behind a public Next.js frontend.",
    stack: ["Whisper", "Deepgram", "NLLB", "Next.js"],
    code: "https://github.com/Pyrex611/wazobia-frontend",
  },
  {
    slug: "spotlex",
    name: "Spotlex World",
    category: "Client website · Next.js",
    description:
      "Marketing site for an environmental services company covering waste management, cleaning, pest control and training — a fast, SEO-ready Next.js build with structured services and editorial content.",
    stack: ["Next.js", "TypeScript", "SEO", "Vercel"],
    live: "https://spotlex.vercel.app",
    wide: true,
  },
];

export type Service = {
  title: string;
  description: string;
  chips: string[];
  icon:
    | "globe"
    | "voice"
    | "layers"
    | "server"
    | "bot"
    | "brain";
};

export const services: Service[] = [
  {
    title: "Website Development",
    description:
      "Company profiles, landing pages, online stores, portals, dashboards and custom business websites — fast, accessible and SEO-ready.",
    chips: ["Next.js", "React", "Landing pages", "Online stores"],
    icon: "globe",
  },
  {
    title: "AI Voice Agents",
    description:
      "Voice receptionists and call workflows for clinics and service businesses, built on Retell AI and ElevenLabs and wired into your booking flow.",
    chips: ["Retell AI", "ElevenLabs", "Clinics", "Booking"],
    icon: "voice",
  },
  {
    title: "Business Systems & SaaS",
    description:
      "Operational systems and custom multi-tenant SaaS for client data, reporting, transactions, user management and internal processes.",
    chips: ["CRM", "Dashboards", "Payments", "Auth"],
    icon: "layers",
  },
  {
    title: "Server & Infrastructure",
    description:
      "Deployment on AWS, GCP and Vercel, including CI/CD, Docker, monitoring, backups and ongoing maintenance.",
    chips: ["AWS", "GCP", "Docker", "CI/CD"],
    icon: "server",
  },
  {
    title: "Automation & Agents",
    description:
      "LLM agents, API integrations, automated outreach, notifications, scraping and custom internal tools that remove manual work.",
    chips: ["LLM", "MCP", "n8n", "API tools"],
    icon: "bot",
  },
  {
    title: "Machine Learning",
    description:
      "NLP, speech, recommendation and time-series forecasting systems — from data and training through to deployment.",
    chips: ["PyTorch", "TensorFlow", "Hugging Face", "RAG"],
    icon: "brain",
  },
];

export const steps = [
  {
    n: "01",
    title: "Requirement Discussion",
    description: "You explain the problem, idea or requirement you want to solve.",
  },
  {
    n: "02",
    title: "Solution Analysis",
    description:
      "I analyse the requirements, propose a technical approach and choose the most suitable solution.",
  },
  {
    n: "03",
    title: "Pricing & Timeline",
    description:
      "Estimated cost, timeline, features and scope are provided once the requirements are clear.",
  },
  {
    n: "04",
    title: "Agreement & Deposit",
    description:
      "The project starts after a written agreement and down payment based on project scale.",
  },
  {
    n: "05",
    title: "Project Development",
    description:
      "Features, interface, system flow and technical requirements are built according to the agreed scope.",
  },
  {
    n: "06",
    title: "Demo & Revision",
    description:
      "The result is tested through a demo, and minor revisions are handled within the initial agreement.",
  },
  {
    n: "07",
    title: "Payment & Delivery",
    description:
      "After approval, the final outcome, source code, files and access are delivered as agreed.",
  },
  {
    n: "08",
    title: "Support & Maintenance",
    description:
      "I can assist with deployment, maintenance, bug fixing and further development as needed.",
  },
] as const;

export const values = [
  {
    title: "Professional",
    description: "A clear workflow, transparent agreement and demo-ready results.",
  },
  {
    title: "Friendly",
    description: "Ask questions and explore options before committing to anything.",
  },
  {
    title: "Solution-Oriented",
    description: "I focus on the right solution, not just writing code.",
  },
  {
    title: "Trustworthy",
    description: "Shipping real products since 2020 — a long-term technology partner.",
  },
] as const;

export type Stat = {
  value?: number;
  suffix?: string;
  display?: string;
  label: string;
  description: string;
};

export const stats: Stat[] = [
  {
    value: 5,
    suffix: "+",
    label: "Years of experience",
    description: "Building and shipping production software since January 2020.",
  },
  {
    value: 15,
    suffix: "+",
    label: "Products shipped",
    description: "Websites, SaaS platforms, voice agents, automation and ML systems.",
  },
  {
    value: 3,
    suffix: "",
    label: "Nigerian languages",
    description: "Speech-to-speech translation built with Whisper, Deepgram and NLLB.",
  },
  {
    display: "AWS + GCP",
    label: "Cloud deployments",
    description: "Plus Vercel, Docker and GitHub Actions CI/CD pipelines.",
  },
];

export const faqs = [
  {
    q: "Can I consult first before starting a project?",
    a: "Yes. You can explain your needs, problem, idea or project overview before deciding to start. The first conversation is free and has no obligation.",
  },
  {
    q: "Do you accept small projects?",
    a: "Yes. I'm open to various project scales as long as the requirements are clear, legal and possible to work on.",
  },
  {
    q: "Will the source code be given to the client?",
    a: "For custom projects, source code and files included in the agreement are delivered after final payment. For store products, files or usage rights follow the product licence.",
  },
  {
    q: "Can you help after a project is completed?",
    a: "Yes. I can assist with deployment, maintenance, bug fixing or further development according to your needs and agreement.",
  },
  {
    q: "Is there a bug warranty?",
    a: "Bugs caused by my work are fixed for free. Third-party changes, servers, external APIs or code changes by others are not included in the free warranty.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. I'm based in Abuja, Nigeria (GMT+1) and work remotely with teams worldwide, overlapping with EST and PST as needed.",
  },
] as const;

export const interests = [
  "Forward Deployed Engineering",
  "AI/ML Engineering",
  "Full-Stack Development",
  "Voice AI",
  "LLM Agents & RAG",
  "Multi-tenant SaaS",
  "Machine Learning",
  "Cloud & DevOps",
] as const;
