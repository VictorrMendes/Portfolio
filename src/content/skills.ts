export type Skill = {
  t: string;
  s: string;
  c: string;
  desc: string;
};

export const skills: Skill[] = [
  { t: "⚛", s: "React", c: "text-cyan-400", desc: "Biblioteca principal. Cria interfaces de usuário dinâmicas e baseadas em componentes reutilizáveis." },
  { t: "JS", s: "JavaScript", c: "text-yellow-400", desc: "A linguagem base que dá vida e lógica às interações da web moderna." },
  { t: "TS", s: "TypeScript", c: "text-blue-500", desc: "Superconjunto de JS que adiciona tipagem estática, garantindo um código mais seguro e escalável." },
  { t: "N", s: "Next.js", c: "text-white", desc: "Framework React para renderização do lado do servidor (SSR) e geração de sites estáticos de alta performance." },
  { t: "PY", s: "Python", c: "text-yellow-500", desc: "Linguagem versátil focada em legibilidade, muito usada em automações, IA e backends robustos." },
  { t: "dj", s: "Django", c: "text-green-600", desc: "Framework web Python de alto nível que incentiva o desenvolvimento rápido e um design limpo." },
  { t: "Fg", s: "Figma", c: "text-pink-400", desc: "Ferramenta de design e prototipagem colaborativa focada na criação de interfaces UI/UX." },
  { t: "UI", s: "Tailwind CSS", c: "text-cyan-300", desc: "Framework CSS utilitário para construir interfaces responsivas e consistentes." },
  { t: "Git", s: "Git", c: "text-orange-500", desc: "Sistema de controle de versão distribuído para rastrear alterações de código em equipe." },
  { t: "PG", s: "PostgreSQL", c: "text-sky-400", desc: "Banco de dados relacional para modelar e consultar os dados da aplicação." },
  { t: "API", s: "REST APIs", c: "text-emerald-400", desc: "Contratos de API autenticados (JWT) entre o front-end e o back-end." },
  { t: "Vue", s: "Vue", c: "text-emerald-400", desc: "Framework JavaScript progressivo para construir interfaces reativas." },
  { t: "N", s: "Node.js", c: "text-green-500", desc: "Ambiente JavaScript no servidor, usado em APIs e ferramentas." },
  { t: "WH", s: "Webhooks", c: "text-orange-400", desc: "Criação e integração de webhooks para receber e disparar eventos entre sistemas." },
  { t: "Kt", s: "Kotlin", c: "text-violet-400", desc: "Linguagem dos apps Android nativos." },
  { t: "JC", s: "Jetpack Compose", c: "text-green-400", desc: "Toolkit declarativo para interfaces Android." },
  { t: "SF", s: "Salesforce", c: "text-sky-400", desc: "Integração com a plataforma de CRM." },
  { t: "As", s: "Asaas", c: "text-blue-400", desc: "Integração de cobranças e pagamentos." },
  { t: "Cal", s: "Calendly", c: "text-blue-500", desc: "Integração de agendamentos." },
  { t: "AI", s: "IA", c: "text-fuchsia-400", desc: "Uso de modelos de linguagem em produtos: tradução, explicação e classificação." },
  { t: "Dk", s: "Docker", c: "text-sky-500", desc: "Containers para empacotar e executar aplicações." },
  { t: "AWS", s: "AWS", c: "text-orange-400", desc: "Monitoramento de logs e serviços na nuvem." },
  { t: "CI", s: "GitHub Actions", c: "text-slate-300", desc: "Pipelines de CI para testes, build e verificações de segurança." },
];
