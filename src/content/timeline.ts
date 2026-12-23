export type TimelineItem = {
  category: string;
  year: string;
  title: string;
  subtitle: string;
  description?: string;
  list: { name: string; date: string }[];
};

export const timeline: TimelineItem[] = [
  {
    category: "Experiência",
    year: "Jun 2026 - Presente",
    title: "Analista Desenvolvedor Fullstack",
    subtitle: "Franq (Fintech)",
    description:
      "Debug e melhorias em sistemas React, Next.js e Vue (frontend) e Python/Django (backend). Criação e integração de webhooks e de APIs de terceiros, monitoramento de logs AWS e desenvolvimento de novos projetos internos.",
    list: [],
  },
  {
    category: "Educação",
    year: "2024 - 2028",
    title: "Ciência da Computação",
    subtitle: "Universidade Anhembi Morumbi",
    list: [],
  },
  {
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
