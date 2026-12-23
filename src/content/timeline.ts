export type TimelineItem = {
  kind: "work" | "education" | "cert";
  category: string;
  year: string;
  title: string;
  subtitle: string;
  description?: string;
  list: { name: string; date: string }[];
};

export const timelinePt: TimelineItem[] = [
  {
    kind: "work",
    category: "Experiência",
    year: "Jun 2026 - Presente",
    title: "Analista Desenvolvedor Fullstack",
    subtitle: "Franq (Fintech)",
    description:
      "Debug e melhorias em sistemas React, Next.js e Vue (frontend) e Python/Django (backend). Criação e integração de webhooks e de APIs de terceiros, monitoramento de logs AWS e desenvolvimento de novos projetos internos.",
    list: [],
  },
  {
    kind: "education",
    category: "Educação",
    year: "2024 - 2028",
    title: "Ciência da Computação",
    subtitle: "Universidade Anhembi Morumbi",
    list: [],
  },
  {
    kind: "cert",
    category: "Certificações",
    year: "2025",
    title: "",
    subtitle: "",
    list: [
      { name: "React / JavaScript", date: "2025" },
      { name: "Python / Django", date: "2025" },
      { name: "Git e GitHub", date: "2025" },
    ],
  },
  {
    kind: "work",
    category: "Experiência",
    year: "Nov 2024 - Mai 2026",
    title: "Analista de Operações",
    subtitle: "Next Rental / Mills",
    description:
      "Desenvolvi um app fullstack (Next.js + Django) usado em produção por uma operação real e um bot em Python que reduziu uma rotina manual de 15 para 3 minutos.",
    list: [
      { name: "Automação com Python", date: "" },
    ],
  },
  {
    kind: "work",
    category: "Experiência",
    year: "2023 - Atual",
    title: "Dev. Freelancer",
    subtitle: "Autônomo",
    list: [
      { name: "Desenvolvimento React", date: "" },
      { name: "Portfólios e E-commerces", date: "" },
    ],
  },
];

export const timelineEn: TimelineItem[] = [
  {
    kind: "work",
    category: "Experience",
    year: "Jun 2026 - Present",
    title: "Full Stack Developer Analyst",
    subtitle: "Franq (Fintech)",
    description:
      "Debugging and improving React, Next.js and Vue (front-end) and Python/Django (back-end) systems. Building and integrating webhooks and third-party APIs, monitoring AWS logs and developing new internal projects.",
    list: [],
  },
  {
    kind: "education",
    category: "Education",
    year: "2024 - 2028",
    title: "Computer Science",
    subtitle: "Universidade Anhembi Morumbi",
    list: [],
  },
  {
    kind: "cert",
    category: "Certifications",
    year: "2025",
    title: "",
    subtitle: "",
    list: [
      { name: "React / JavaScript", date: "2025" },
      { name: "Python / Django", date: "2025" },
      { name: "Git and GitHub", date: "2025" },
    ],
  },
  {
    kind: "work",
    category: "Experience",
    year: "Nov 2024 - May 2026",
    title: "Operations Analyst",
    subtitle: "Next Rental / Mills",
    description:
      "Built a full stack app (Next.js + Django) used in production by a real operation, and a Python bot that cut a manual routine from 15 to 3 minutes.",
    list: [
      { name: "Python automation", date: "" },
    ],
  },
  {
    kind: "work",
    category: "Experience",
    year: "2023 - Present",
    title: "Freelance Developer",
    subtitle: "Self-employed",
    list: [
      { name: "React development", date: "" },
      { name: "Portfolios and e-commerce", date: "" },
    ],
  },
];

export const timeline = { pt: timelinePt, en: timelineEn };
