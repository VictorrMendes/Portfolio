import type { ReactNode } from "react";
import { SITE } from "@/content/site";
import PsiqueDemo from "@/components/home/demos/PsiqueDemo";
import FinanceDemo from "@/components/home/demos/FinanceDemo";
import EntrelinhasDemo from "@/components/home/demos/EntrelinhasDemo";

export type Project = {
  slug: string;
  title: string;
  shortDesc: string;
  tech: string[];
  image?: string;
  cat: string;
  link: string;
  content: ReactNode;
  demo?: ReactNode;
};

const WRAP = "space-y-4 md:space-y-6 text-[var(--muted)] text-base md:text-lg leading-relaxed";
const H = "text-[var(--ink)] text-lg md:text-xl font-semibold tracking-tight mt-8 md:mt-10 mb-3";
const UL = "list-disc pl-5 space-y-2 md:space-y-3";
const B = "font-medium text-[var(--ink)]";

export const projects: Project[] = [
  {
    slug: "psique",
    title: "Psique",
    demo: <PsiqueDemo />,
    shortDesc: "Plataforma de gestão para clínicas de psicologia: agenda, prontuários, pacotes de sessões e faturamento, com API em Django e interface em Next.js.",
    tech: ["Next.js", "TypeScript", "Django", "DRF", "JWT", "PostgreSQL", "Docker"],
    image: "/psique.png",
    cat: "Web apps",
    link: "https://github.com/VictorrMendes/psique",
    content: (
      <div className={WRAP}>
        <p>Psicólogos controlam pacientes, horários e pagamentos em planilhas e mensagens soltas, e isso dificulta saber quem está com sessões vencidas, o que já foi pago e o que foi tratado em cada atendimento. O Psique reúne tudo isso em um só sistema.</p>

        <h4 className={H}>O que faz</h4>
        <ul className={UL}>
          <li><strong className={B}>Pacientes:</strong> cadastro completo com anamnese e histórico.</li>
          <li><strong className={B}>Agenda:</strong> consultas com status e modalidade (presencial ou online).</li>
          <li><strong className={B}>Prontuários:</strong> evolução clínica por sessão, com acesso restrito.</li>
          <li><strong className={B}>Pacotes de sessões:</strong> sessões pré-pagas com controle de uso e validade.</li>
          <li><strong className={B}>Faturamento:</strong> pagamentos, recibos automáticos e balanço mensal.</li>
          <li><strong className={B}>Dashboard:</strong> visão consolidada com alertas clínicos e indicadores.</li>
        </ul>

        <h4 className={H}>Front-end</h4>
        <ul className={UL}>
          <li><strong className={B}>Interface:</strong> Next.js 15 (App Router) com React 19, TypeScript e Tailwind, organizada por domínio: pacientes, agenda, prontuários, pacotes e faturamento.</li>
          <li><strong className={B}>Camadas:</strong> componentes de tela separados de uma camada de serviços que concentra o acesso à API e a agregação dos dados do dashboard.</li>
          <li><strong className={B}>Sessão:</strong> o navegador nunca fala direto com o back-end: route handlers do Next.js fazem o proxy, guardam os tokens em cookies httpOnly e renovam o acesso sozinhos.</li>
        </ul>

        <h4 className={H}>Back-end</h4>
        <ul className={UL}>
          <li><strong className={B}>API:</strong> REST em Django 5 e Django REST Framework, com autenticação JWT (access e refresh) e todas as rotas protegidas por padrão.</li>
          <li><strong className={B}>Isolamento de dados:</strong> cada psicólogo enxerga só os próprios pacientes, consultas, prontuários e pagamentos. O filtro vive em uma ViewSet base, então nenhuma tela nova nasce sem ele.</li>
          <li><strong className={B}>Validação:</strong> regras nos serializers, como impedir uma consulta ligada a paciente de outro psicólogo, e valores monetários em decimal, nunca em ponto flutuante.</li>
          <li><strong className={B}>Regras de negócio no servidor:</strong> agendar uma sessão avulsa ou vender um pacote gera a cobrança correspondente dentro de uma transação, e o saldo de sessões do pacote é calculado pela API.</li>
          <li><strong className={B}>Banco:</strong> modelos com data de criação e alteração, índices pelas consultas mais usadas (psicólogo e data) e PostgreSQL em produção.</li>
        </ul>

        <h4 className={H}>Arquitetura e qualidade</h4>
        <ul className={UL}>
          <li><strong className={B}>Organização:</strong> modelos, serializers, views e rotas separados por responsabilidade.</li>
          <li><strong className={B}>Testes:</strong> 40 testes automatizados no back-end, entre unitários e de integração, e Jest com Testing Library no front.</li>
          <li><strong className={B}>Entrega:</strong> Docker Compose com PostgreSQL, Django com Gunicorn e Next.js em modo standalone.</li>
        </ul>
      </div>
    ),
  },
  {
    slug: "financevm",
    title: "FinanceVM",
    demo: <FinanceDemo />,
    shortDesc: "Um gestor financeiro com dashboard de ativos, análise gráfica e agenda de pagamentos. Next.js 15 + TypeScript + Django. Deploy na Vercel.",
    tech: ["Next.js 15", "TypeScript", "Tailwind v4", "Django"],
    image: "/projects/financeVM.png",
    cat: "Web apps",
    link: "https://myfinances-self.vercel.app/login",
    content: (
      <div className={WRAP}>
        <p>Para enxergar para onde o dinheiro vai, não basta anotar gastos: é preciso ver o saldo real, o que ainda vai vencer e quanto está guardado. O FinanceVM é um aplicativo web progressivo (PWA) de finanças pessoais, com interface de fintech e pensado primeiro para o celular.</p>

        <h4 className={H}>O que faz</h4>
        <ul className={UL}>
          <li><strong className={B}>Painel:</strong> saldo líquido com projeção do mês, reservas e visão consolidada de entradas, saídas e cartão de crédito.</li>
          <li><strong className={B}>Agenda de pagamentos:</strong> alertas de contas atrasadas, que vencem hoje e as próximas.</li>
          <li><strong className={B}>Lançamentos:</strong> registro rápido de receitas, despesas e faturas, com categorias, bancos, cartões e caixinhas.</li>
          <li><strong className={B}>Relatórios:</strong> distribuição de gastos por categoria e ranking de consumo.</li>
          <li><strong className={B}>PWA:</strong> instalável no Android e no iOS, com service worker (Workbox).</li>
        </ul>

        <h4 className={H}>Front-end</h4>
        <ul className={UL}>
          <li><strong className={B}>Interface:</strong> Next.js (App Router) com TypeScript e Tailwind v4, mobile-first, e gráficos com Recharts.</li>
          <li><strong className={B}>Organização:</strong> uma rota por área do produto (painel, lançamentos, cartões, contas a pagar, caixinhas, categorias, bancos, relatórios e perfil).</li>
          <li><strong className={B}>Acesso à API:</strong> um cliente único concentra as chamadas, envia a sessão por cookie e, ao receber 401, tenta renovar o acesso uma vez e repete a chamada. Se a renovação falha, encerra a sessão e leva ao login.</li>
          <li><strong className={B}>Segurança no navegador:</strong> o front não guarda o token: no armazenamento local fica só um indicador de sessão.</li>
        </ul>

        <h4 className={H}>Back-end</h4>
        <ul className={UL}>
          <li><strong className={B}>API:</strong> REST em Django, em produção, consumida pelo front. O repositório é privado por conter regras e dados pessoais.</li>
          <li><strong className={B}>Autenticação:</strong> JWT com refresh token, e fluxos de perfil e redefinição de senha.</li>
        </ul>

        <h4 className={H}>Arquitetura e qualidade</h4>
        <ul className={UL}>
          <li><strong className={B}>Separação:</strong> front e API são projetos independentes, ligados só pelo contrato REST.</li>
          <li><strong className={B}>Entrega:</strong> front na Vercel e API publicada separadamente, cada uma com seu próprio deploy.</li>
        </ul>
      </div>
    ),
  },
  {
    slug: "entrelinhas",
    title: "Entrelinhas",
    demo: <EntrelinhasDemo />,
    shortDesc: "Leitor de livros bilíngue para Android. Toque numa palavra e a tradução vem no sentido da frase, com IA para explicar trechos e treino de escuta.",
    tech: ["Kotlin", "Jetpack Compose", "ML Kit", "Node.js", "Fastify", "Gemini", "Docker"],
    image: "/entrelinhas.png",
    cat: "Apps mobile",
    link: "https://github.com/VictorrMendes/Entrelinhas",
    content: (
      <div className={WRAP}>
        <p>Ler no original é o melhor treino de idioma, mas parar para abrir o dicionário cansa. Um tradutor comum também erra o sentido: em &quot;a bright cold day&quot;, <em>bright</em> é &quot;claro&quot;, e não &quot;brilhante&quot;. O Entrelinhas traduz a palavra olhando a frase inteira.</p>

        <h4 className={H}>O que faz</h4>
        <ul className={UL}>
          <li><strong className={B}>Leitura:</strong> EPUB, FB2, PDF e TXT, com OCR offline em PDFs escaneados.</li>
          <li><strong className={B}>Tradução:</strong> online (Gemini) ou offline (ML Kit), e modo Entrelinhas, com a tradução de cada frase logo abaixo dela.</li>
          <li><strong className={B}>Explicar:</strong> a IA comenta o sentido na frase, a gramática e dá um exemplo novo.</li>
          <li><strong className={B}>Escuta:</strong> leitura em voz alta, ditado e nota de pronúncia.</li>
          <li><strong className={B}>Vocabulário:</strong> repetição espaçada (Leitner) e exportação para o Anki.</li>
          <li><strong className={B}>Hábito:</strong> metas diárias, ofensiva, XP e conquistas. Cada livro recebe um nível CEFR estimado pela IA.</li>
        </ul>

        <h4 className={H}>Front-end</h4>
        <ul className={UL}>
          <li><strong className={B}>Android:</strong> app nativo em Kotlin com Jetpack Compose, para Android 7 ou superior, com tradução e OCR que funcionam offline.</li>
          <li><strong className={B}>Web:</strong> também existe uma versão web instalável (PWA), feita em React com Vite e pensada para o celular.</li>
          <li><strong className={B}>Sincronização:</strong> livros, progresso, vocabulário e destaques acompanham a conta entre aparelhos, e o conflito se resolve pela alteração mais recente de cada registro.</li>
        </ul>

        <h4 className={H}>Back-end</h4>
        <ul className={UL}>
          <li><strong className={B}>API:</strong> TypeScript com Fastify e SQLite, dividida em módulos: autenticação, tradução, sincronização, livros e relatórios de erro. Migrações em SQL numerado, aplicadas na subida.</li>
          <li><strong className={B}>Autenticação:</strong> conta anônima por aparelho e conta com e-mail, com senha em scrypt e JWT. Login com resposta igual para e-mail inexistente e senha errada, bloqueio temporário após tentativas erradas e limite por IP. Recuperação de senha por código de uso limitado.</li>
          <li><strong className={B}>Validação e erros:</strong> entrada validada por schema em cada rota e erros sempre no mesmo formato, sem expor detalhes internos.</li>
          <li><strong className={B}>IA com resiliência:</strong> se o modelo principal demora ou recusa, a pergunta segue para um modelo de reserva e vale a primeira resposta. Há cota diária por conta e cache das traduções, para a mesma nunca ser paga duas vezes.</li>
          <li><strong className={B}>Operação:</strong> healthcheck, logs estruturados, desligamento limpo e envio de crashes do app para diagnóstico.</li>
        </ul>

        <h4 className={H}>Arquitetura e qualidade</h4>
        <ul className={UL}>
          <li><strong className={B}>Organização:</strong> app e API separados, cada um dividido por funcionalidade, com a regra de negócio fora da interface.</li>
          <li><strong className={B}>Testes:</strong> 21 testes no back-end, 25 no Android (incluindo interface, sem emulador) e testes na versão web.</li>
          <li><strong className={B}>Pipeline:</strong> CI no GitHub Actions com lint, tipos, testes e build, APK de release por PR, CodeQL e Dependabot.</li>
        </ul>
      </div>
    ),
  },
  {
    slug: "amazonas-films",
    title: "Amazonas Films",
    shortDesc: "Landing page Empresarial em React com formulário de orçamento dinâmico.",
    tech: ["React 17", "Bootstrap", "EmailJS", "Slick"],
    image: "/projects/amazonasfilms.png",
    cat: "Sites",
    link: "https://amazonas-films.com/",
    content: (
      <div className="space-y-4 md:space-y-6 text-[var(--muted)] text-base md:text-lg leading-relaxed">
        <p>Landing page Empresarial da Amazonas Filmes e Adesivos, desenvolvida em React, com foco em apresentação de serviços, galeria de projetos, depoimentos e formulário de contato para solicitação de orçamentos.</p>

        <h4 className="text-[var(--ink)] text-lg md:text-xl font-semibold tracking-tight mt-8 md:mt-10 mb-3">Visão Geral do Projeto</h4>
        <p>O projeto é uma SPA (Single Page Application) com navegação por rolagem suave entre seções. Os textos e dados principais ficam centralizados em um arquivo JSON, facilitando a manutenção futura.</p>

        <h4 className="text-[var(--ink)] text-lg md:text-xl font-semibold tracking-tight mt-8 md:mt-10 mb-3">Funcionalidades e Integrações</h4>
        <ul className="list-disc pl-5 space-y-2 md:space-y-3">
          <li><strong className="font-medium text-[var(--ink)]">EmailJS:</strong> Integração direta no front-end para envio de e-mails de orçamento sem necessidade de um backend próprio.</li>
          <li><strong className="font-medium text-[var(--ink)]">Carrossel Interativo:</strong> Utilização do React Slick e Yet Another React Lightbox para uma galeria de portfólio imersiva.</li>
          <li><strong className="font-medium text-[var(--ink)]">Estilização Híbrida:</strong> Combinação de CSS Customizado com a base sólida do Bootstrap e ícones do Font Awesome.</li>
        </ul>
      </div>
    ),
  },
  {
    slug: "predserv-engenharia",
    title: "Predserv Engenharia",
    shortDesc: "Landing page corporativa focada em conversão, portfólio de obras e alta velocidade.",
    tech: ["Next.js 16", "React 19", "Tailwind 4"],
    image: "/projects/predserv.png",
    cat: "Sites",
    link: "https://predservengenharia.com.br/",
    content: (
      <div className="space-y-4 md:space-y-6 text-[var(--muted)] text-base md:text-lg leading-relaxed">
        <p>Site Empresarial desenvolvido para cliente real (Predserv Engenharia & Reformas Civis), com foco em apresentação de serviços, prova social e captação de contatos.</p>

        <h4 className="text-[var(--ink)] text-lg md:text-xl font-semibold tracking-tight mt-8 md:mt-10 mb-3">Visão Geral do Projeto</h4>
        <ul className="list-disc pl-5 space-y-2 md:space-y-3">
          <li><strong className="font-medium text-[var(--ink)]">Foco em Conversão:</strong> Estrutura de UX desenhada para transmitir credibilidade e facilitar a solicitação de orçamentos (Leads).</li>
          <li><strong className="font-medium text-[var(--ink)]">Conteúdo Desacoplado:</strong> Arquitetura orientada para manutenção onde todo o conteúdo (textos, depoimentos, serviços) fica centralizado em um arquivo isolado (`content.ts`), permitindo atualizações fáceis sem alterar os componentes.</li>
          <li><strong className="font-medium text-[var(--ink)]">Vanguarda Técnica:</strong> Utilizando as versões mais recentes das ferramentas web (Next.js 16 App Router e React 19).</li>
        </ul>
      </div>
    ),
  },
  {
    slug: "khonshu",
    title: "KHONSHU",
    shortDesc: "Assistente de IA pessoal que roda 100% local, com memória persistente, RAG e arquitetura de plugins. A LLM é um serviço trocável, não o centro do sistema.",
    tech: ["FastAPI", "Next.js", "PostgreSQL", "pgvector", "RAG", "Ollama"],
    cat: "IA e sistemas",
    link: "https://github.com/VictorrMendes/HomeLab",
    content: (
      <div className={WRAP}>
        <p>Um &quot;sistema operacional cognitivo&quot; pessoal: centraliza conhecimento, executa ações e aprende com o uso. Roda localmente e nenhum dado sai do servidor sem permissão.</p>

        <h4 className={H}>Princípios de projeto</h4>
        <ul className={UL}>
          <li><strong className={B}>Modularidade:</strong> cada componente é substituível sem afetar os demais.</li>
          <li><strong className={B}>Local-first:</strong> os dados ficam no servidor próprio.</li>
          <li><strong className={B}>IA desacoplada:</strong> trocar o modelo ou o banco não pode quebrar as capacidades do sistema.</li>
          <li><strong className={B}>Observabilidade:</strong> tudo que acontece é registrado, mensurável e auditável.</li>
        </ul>

        <h4 className={H}>Arquitetura</h4>
        <ul className={UL}>
          <li><strong className={B}>API e interface:</strong> FastAPI no back-end e Next.js no front (chat, dashboard, tarefas e inbox).</li>
          <li><strong className={B}>Memória:</strong> busca semântica sobre PostgreSQL com pgvector.</li>
          <li><strong className={B}>Plugins:</strong> integrações por contrato, com workflows, domótica e documentos.</li>
          <li><strong className={B}>Documentação:</strong> modelo de domínio, eventos, SDK de plugins e ADRs.</li>
          <li><strong className={B}>Restrição real:</strong> roda num notebook de 16 GB, então a arquitetura é desenhada em torno de modelos de ~8B parâmetros.</li>
        </ul>
      </div>
    ),
  },
  {
    slug: "catmap",
    title: "CatMap",
    shortDesc: "App colaborativo para mapear gatos de rua: foto, GPS e características num mapa coletivo que também serve de vitrine para adoção.",
    tech: ["React Native", "Expo", "TypeScript", "Firebase", "Zustand"],
    cat: "Apps mobile",
    link: SITE.github,
    content: (
      <div className={WRAP}>
        <p>Avistamentos de gatos de rua (&quot;vi um malhado na esquina&quot;) se perdem. Sem registro, ninguém sabe se é o mesmo gato nem quem pode adotá-lo. O CatMap transforma esses avistamentos em um mapa estruturado e colaborativo.</p>

        <h4 className={H}>O que faz</h4>
        <ul className={UL}>
          <li><strong className={B}>Registro:</strong> cadastro do gato com foto, localização e características.</li>
          <li><strong className={B}>Mapa coletivo:</strong> consulta por proximidade.</li>
          <li><strong className={B}>Conta:</strong> login com e-mail e Google, e notificações.</li>
        </ul>

        <h4 className={H}>Arquitetura</h4>
        <ul className={UL}>
          <li><strong className={B}>Multiplataforma:</strong> um único código para iOS e Android, com Expo Router e TypeScript estrito.</li>
          <li><strong className={B}>Geoconsultas:</strong> geohash no Firestore (geofire-common).</li>
          <li><strong className={B}>Custo zero:</strong> Firebase no plano gratuito e imagens no Cloudinary via REST.</li>
          <li><strong className={B}>Organização:</strong> estado global com Zustand e camada de serviços separada da interface.</li>
        </ul>
      </div>
    ),
  },
  {
    slug: "oracle-fin",
    title: "Oracle-Fin",
    shortDesc: "Plataforma fullstack de análise financeira integrando Brapi, Yahoo Finance e OpenFinData. Autenticação JWT e alertas configuráveis.",
    tech: ["React", "TypeScript", "Python", "Django", "PostgreSQL"],
    image: "/projects/oracle.jpg",
    cat: "Web apps",
    link: SITE.github,
    content: (
      <div className="space-y-4 md:space-y-6 text-[var(--muted)] text-base md:text-lg leading-relaxed">
        <p>Plataforma fullstack de análise financeira que integra múltiplas fontes de dados de mercado (Brapi, Yahoo Finance, OpenFinData) para consolidar cotações, indicadores e finanças pessoais em um só lugar.</p>

        <h4 className="text-[var(--ink)] text-lg md:text-xl font-semibold tracking-tight mt-8 md:mt-10 mb-3">Detalhes Técnicos</h4>
        <ul className="list-disc pl-5 space-y-2 md:space-y-3">
          <li><strong className="font-medium text-[var(--ink)]">Autenticação:</strong> Login seguro via JWT com fluxo de refresh token.</li>
          <li><strong className="font-medium text-[var(--ink)]">Alertas Configuráveis:</strong> Notificações customizadas por ativo e indicador financeiro.</li>
          <li><strong className="font-medium text-[var(--ink)]">Integração de dados:</strong> consolida cotações e indicadores de três fontes (Brapi, Yahoo Finance e OpenFinData) em um só lugar.</li>
          <li><strong className="font-medium text-[var(--ink)]">Stack:</strong> Frontend em React + TypeScript consumindo uma API REST em Python/Django com PostgreSQL.</li>
        </ul>
      </div>
    ),
  },
  {
    slug: "casamento",
    title: "Casamento",
    shortDesc: "Site de casamento com convite individual por link, confirmação de presença, lista de presentes com cotas via Pix e painel de administração.",
    tech: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Docker"],
    cat: "Web apps",
    link: "https://github.com/VictorrMendes/Casamento",
    content: (
      <div className={WRAP}>
        <p>Site de casamento em que cada convidado acessa tudo por um link único e pessoal, sem senha e sem página pública.</p>

        <h4 className={H}>O que faz</h4>
        <ul className={UL}>
          <li><strong className={B}>Convite individual:</strong> link não adivinhável, que mostra só os eventos para os quais o convidado foi chamado. As opções de RSVP mudam conforme o convite.</li>
          <li><strong className={B}>Lista de presentes:</strong> itens físicos e cotas via Pix, com a reserva ligada ao convidado.</li>
          <li><strong className={B}>Painel dos noivos:</strong> login, estatísticas de confirmações e gestão de convidados e presentes.</li>
        </ul>

        <h4 className={H}>Arquitetura</h4>
        <ul className={UL}>
          <li><strong className={B}>Next.js 16:</strong> Server Components para leitura e Server Actions para toda escrita.</li>
          <li><strong className={B}>Autenticação:</strong> hash scrypt com comparação em tempo constante e sessão em cookie assinado (HMAC) e httpOnly.</li>
          <li><strong className={B}>Validação no servidor:</strong> as opções de RSVP são recalculadas a partir do banco, e nunca vêm do formulário.</li>
          <li><strong className={B}>Concorrência:</strong> a reserva de presente é atômica, para dois convidados não reservarem o mesmo item.</li>
          <li><strong className={B}>Deploy:</strong> Docker Compose (app + PostgreSQL) com volumes persistentes.</li>
        </ul>
      </div>
    ),
  },
  {
    slug: "leituraxp",
    title: "LeituraXP",
    shortDesc: "Buscador de livros com autenticação e consumo de APIs externas de literatura.",
    tech: ["Next.js", "React", "Tailwind", "shadcn/ui"],
    image: "/projects/leituraxp.png",
    cat: "Web apps",
    link: "https://leitura-xp.vercel.app",
    content: (
      <div className="space-y-4 md:space-y-6 text-[var(--muted)] text-base md:text-lg leading-relaxed">
        <p>Um buscador de livros que permite acessar detalhes e sinopses de diversas obras, consumindo a Google Books API. Desenvolvido para unir minhas paixões por leitura e programação.</p>

        <h4 className="text-[var(--ink)] text-lg md:text-xl font-semibold tracking-tight mt-8 md:mt-10 mb-3">Detalhes Técnicos</h4>
        <ul className="list-disc pl-5 space-y-2 md:space-y-3">
          <li><strong className="font-medium text-[var(--ink)]">Gerenciamento de Estado:</strong> Uso da Context API do React para gerenciar o estado global de autenticação com persistência no LocalStorage.</li>
          <li><strong className="font-medium text-[var(--ink)]">Rotas Protegidas:</strong> Implementação de Next.js Middleware para bloquear acesso a áreas internas sem sessão ativa.</li>
          <li><strong className="font-medium text-[var(--ink)]">Consumo de Dados Avançado:</strong> Controle manual de estados (`isLoading`, `isError`, `data`) nativamente via Fetch e useEffect, sem bibliotecas de terceiros.</li>
          <li><strong className="font-medium text-[var(--ink)]">UI/UX:</strong> Componentização moderna baseada no shadcn/ui.</li>
        </ul>
      </div>
    ),
  },
];
