"""Gera os currículos (PT e EN) em public/ a partir de scripts/resume-base.pdf (o layout original).
Apaga só o texto de cada bloco e reescreve no mesmo lugar; barras, linhas e cores originais ficam.
Uso: python scripts/build-resume.py   (requer PyMuPDF: pip install pymupdf; fonte Calibri do Windows)
Mantenha em sincronia com src/content/{timeline,projects,skills}.ts e site.ts."""
import pymupdf

BASE = "scripts/resume-base.pdf"
OUT = {"pt": "public/Currculo_Victor_Mendes_Desenvolvedor.pdf", "en": "public/Resume_Victor_Mendes_Full_Stack_Developer.pdf"}
FONTS = pymupdf.Archive("C:/Windows/Fonts")
BAR = (225 / 255, 228 / 255, 232 / 255)  # cinza-azulado das barras
NAVY = (0x38 / 255, 0x4D / 255, 0x6B / 255)  # azul dos títulos
LINK = "#467785"

CSS = """
@font-face {font-family: cal; src: url(calibri.ttf);}
@font-face {font-family: cal; font-weight: bold; src: url(calibrib.ttf);}
body, p, ul, li, b { font-family: cal; font-size: 9.5pt; line-height: 1.28; color: #000; }
a { font-family: cal; font-size: 9.5pt; }
p { margin: 0; }
b { font-weight: bold; }
a { color: %s; text-decoration: underline; }
ul { margin: 0; padding-left: 14pt; }
li { margin: 0; }
.g { margin-top: 5pt; }
""" % LINK

# regiões de texto (x0, y0, x1, y1) no layout original
R = {
    "summary": (25, 175, 362, 292),
    "proj": (24, 323, 362, 538),
    "jobs": (24, 543, 362, 828),
    "contact": (384, 176, 566, 240),
    "links": (384, 309, 566, 378),
    "skills": (384, 406, 566, 564),
    "edu": (384, 586, 566, 652),
    "courses": (384, 674, 566, 828),
}
# barras de cabeçalho (retângulos medidos no original)
BARS = {
    "summary": (24.8, 146.8, 350.8, 160.8),
    "contact": (383.2, 147.5, 557.2, 161.2),
    "history": (24.0, 307.2, 347.8, 321.0),
    "edu": (393.2, 569.8, 566.2, 583.2),
    "courses": (382.8, 658.5, 555.2, 672.0),
}

LINKS = {
    "gh": ("github.com/VictorrMendes", "https://github.com/VictorrMendes"),
    "site": ("vmstorm.com.br", "https://www.vmstorm.com.br"),
    "in": ("linkedin.com/in/victor-mendes-de-souza-728270234", "https://www.linkedin.com/in/victor-mendes-de-souza-728270234/"),
}
A = lambda k: f'<a href="{LINKS[k][1]}">{LINKS[k][0]}</a>'


def job(title, org, items):
    lis = "".join(f"<li>{i}</li>" for i in items)
    return f'<p class="g"><b>{title}</b><br>&nbsp;&nbsp;<b>{org}</b></p><ul>{lis}</ul>'


def proj(name, text):
    return f'<li class="g"><b>{name}:</b> {text}</li>'


DATA = {
    "pt": {
        "headings": None,  # PT mantém os cabeçalhos originais
        "summary": "<p>Engenheiro de software full stack e estudante de Ciência da Computação. Atuo em uma fintech com React, Next.js e Vue no front-end e Python/Django no back-end, criando e integrando webhooks e APIs de terceiros e monitorando logs na AWS. Construo aplicações web e mobile de ponta a ponta, com atenção à clareza do código e aos testes.</p><p class='g'>Busco constantemente aprimorar minhas aplicações, priorizando performance, usabilidade e boas práticas de desenvolvimento.</p>",
        "proj": "<p><b>Alguns projetos finalizados, disponíveis no meu GitHub:</b></p><ul>"
        + proj("Psique", "plataforma de gestão para clínicas de psicologia, com agenda, prontuários, pacotes de sessões e faturamento. Next.js, TypeScript, Django/DRF, JWT, PostgreSQL e Docker.")
        + proj("FinanceVM", "gestor financeiro com dashboard de ativos, análise gráfica e agenda de pagamentos. Next.js, TypeScript e Django.")
        + proj("Entrelinhas", "leitor de livros bilíngue para Android, com tradução contextual e explicações por IA. Kotlin, Jetpack Compose, Node.js e Docker.")
        + proj("KHONSHU", "assistente de IA pessoal local, com memória persistente, RAG e plugins. FastAPI, Next.js, PostgreSQL e Ollama.")
        + proj("Oracle-Fin", "plataforma de análise financeira com autenticação JWT e alertas configuráveis. React, TypeScript, Python e Django.")
        + proj("Sites empresariais", "Amazonas Films e Predserv Engenharia: landing pages em React e Next.js com foco em conversão e SEO.")
        + "</ul>",
        "jobs": job("Analista Desenvolvedor Fullstack", "Franq (Fintech) (06/2026 - Atual)", [
            "Debug e melhorias em sistemas React, Next.js e Vue (front-end) e Python/Django (back-end).",
            "Criação e integração de webhooks e de APIs de terceiros.",
            "Monitoramento de logs na AWS e desenvolvimento de novos projetos internos.",
        ]) + job("Analista de Operações", "Next Rental / Mills (11/2024 - 05/2026)", [
            "Desenvolvimento de um app full stack (Next.js + Django) usado em produção por uma operação real.",
            "Bot de automação em Python (sistema Engeman) que reduziu uma rotina manual de 15 para 3 minutos.",
            "Lançamento e acompanhamento de ordens de serviço e controle de manutenções preventivas.",
        ]) + job("Desenvolvedor Freelancer", "Autônomo (2023 - Atual)", [
            "Sites empresariais e e-commerces em React e Next.js, com SEO, domínio, DNS e e-mail profissional.",
        ]),
        "links": f"<ul><li>GitHub: {A('gh')}</li><li>Portfólio: {A('site')}</li><li>LinkedIn: {A('in')}</li></ul>",
        "skills": "<ul>" + "".join(f"<li>{x}</li>" for x in [
            "Linguagens: TypeScript, JavaScript, Python, Kotlin, C++",
            "Front-end: React, Next.js, Vue, Tailwind CSS",
            "Back-end: Django/DRF, FastAPI, Node.js, APIs REST, Webhooks, PostgreSQL",
            "Infra e qualidade: AWS, Docker, Git, GitHub Actions, testes automatizados",
            "Integrações e IA: Salesforce, Asaas, Calendly, LLMs",
            "Mobile e design: Jetpack Compose, React Native, Figma",
        ]) + "</ul>",
    },
    "en": {
        "headings": {"summary": "PROFESSIONAL SUMMARY", "contact": "CONTACT", "history": "WORK HISTORY", "edu": "EDUCATION", "courses": "COURSES"},
        "contact": "<p><b>Phone:</b> +55 (31) 99818-6472<br><b>Email:</b> victo.mendes.souza@gmail.com<br><b>Location:</b> Juatuba, MG, Brazil</p>",
        "summary": "<p>Full stack software engineer and Computer Science student. I work at a fintech with React, Next.js and Vue on the front-end and Python/Django on the back-end, building and integrating webhooks and third-party APIs and monitoring AWS logs. I build web and mobile applications end to end, with attention to code clarity and testing.</p><p class='g'>I constantly improve my applications, prioritizing performance, usability and good development practices.</p>",
        "proj": "<p><b>Some finished projects, available on my GitHub:</b></p><ul>"
        + proj("Psique", "management platform for psychology clinics, with scheduling, records, session packages and billing. Next.js, TypeScript, Django/DRF, JWT, PostgreSQL and Docker.")
        + proj("FinanceVM", "personal finance manager with asset dashboard, charts and payment schedule. Next.js, TypeScript and Django.")
        + proj("Entrelinhas", "bilingual book reader for Android, with contextual translation and AI explanations. Kotlin, Jetpack Compose, Node.js and Docker.")
        + proj("KHONSHU", "local personal AI assistant with persistent memory, RAG and plugins. FastAPI, Next.js, PostgreSQL and Ollama.")
        + proj("Oracle-Fin", "financial analysis platform with JWT authentication and configurable alerts. React, TypeScript, Python and Django.")
        + proj("Business websites", "Amazonas Films and Predserv Engenharia: React and Next.js landing pages focused on conversion and SEO.")
        + "</ul>",
        "jobs": job("Full Stack Developer Analyst", "Franq (Fintech) (06/2026 - Present)", [
            "Debugging and improving React, Next.js and Vue (front-end) and Python/Django (back-end) systems.",
            "Building and integrating webhooks and third-party APIs.",
            "Monitoring AWS logs and developing new internal projects.",
        ]) + job("Operations Analyst", "Next Rental / Mills (11/2024 - 05/2026)", [
            "Built a full stack app (Next.js + Django) used in production by a real operation.",
            "Python automation bot (Engeman system) that cut a manual routine from 15 to 3 minutes.",
            "Service order entry and tracking, and preventive maintenance control.",
        ]) + job("Freelance Developer", "Self-employed (2023 - Present)", [
            "Business websites and e-commerce stores in React and Next.js, with SEO, domain, DNS and professional email.",
        ]),
        "links": f"<ul><li>GitHub: {A('gh')}</li><li>Portfolio: {A('site')}</li><li>LinkedIn: {A('in')}</li></ul>",
        "skills": "<ul>" + "".join(f"<li>{x}</li>" for x in [
            "Languages: TypeScript, JavaScript, Python, Kotlin, C++",
            "Front-end: React, Next.js, Vue, Tailwind CSS",
            "Back-end: Django/DRF, FastAPI, Node.js, REST APIs, Webhooks, PostgreSQL",
            "Infra and quality: AWS, Docker, Git, GitHub Actions, automated testing",
            "Integrations and AI: Salesforce, Asaas, Calendly, LLMs",
            "Mobile and design: Jetpack Compose, React Native, Figma",
        ]) + "</ul>",
        "edu": "<ul><li>Studying Computer Science, 2024 – 2028<br>Universidade Anhembi Morumbi - Remote</li></ul>",
        "courses": "<ul>" + "".join(f"<li>{x}</li>" for x in [
            "React / Next JS (Alura, 2025)",
            "Python: Object-Oriented Programming and API Consumption (Alura, 2025)",
            "Front-End Immersion (Alura, 2024)",
            "Software Testing Bootcamp (Matera, 2025)",
            "Computer Programming Logic (Anhanguera Educacional, 2023)",
            "SQL Database Modeling (Alura, 2024)",
        ]) + "</ul>",
    },
}
# PT mantém contato, formação e cursos do original
KEEP_PT = {"contact", "edu", "courses"}


def render(lang):
    d = DATA[lang]
    doc = pymupdf.open(BASE)
    pg = doc[0]
    regions = [k for k in R if k in d]
    for k in regions:
        pg.add_redact_annot(pymupdf.Rect(R[k]))
    # EN: remove o texto dos cabeçalhos que mudam (GRADUAÇÃO/CURSOS são texto; os outros são desenho)
    if d["headings"]:
        for k in ("edu", "courses"):
            pg.add_redact_annot(pymupdf.Rect(BARS[k]))
    # REMOVE_IF_COVERED apaga os sublinhados antigos dos links, que ficam dentro das regiões
    pg.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_COVERED)
    if d["headings"]:
        for k, label in d["headings"].items():
            r = pymupdf.Rect(BARS[k])
            if k not in ("edu", "courses"):  # esses dois são texto, já removido; a faixa apagaria as linhas acima deles
                pg.draw_rect(r + (-1, -3, 1, 3), color=None, fill=(1, 1, 1))  # cobre resquícios do título antigo (desenho)
            pg.draw_rect(r, color=None, fill=BAR)
            pg.insert_text((r.x0 + 2, r.y1 - 3.2), label, fontname="calibb", fontfile="C:/Windows/Fonts/calibrib.ttf", fontsize=13.6, color=NAVY)
    for k in regions:
        spare, scale = pg.insert_htmlbox(pymupdf.Rect(R[k]), d[k], css=CSS, archive=FONTS, scale_low=0.6)
        if spare < 0:
            print("  NÃO CABE:", lang, k)
        elif scale < 1:
            print(f"  reduzido {lang}/{k}: {scale:.2f}")
    doc.set_metadata({"title": "Victor Mendes de Souza - " + ("Engenheiro de Software Full Stack" if lang == "pt" else "Full Stack Software Engineer"), "author": "Victor Mendes de Souza"})
    doc.save(OUT[lang], garbage=3, deflate=True)
    print(lang, OUT[lang])


if __name__ == "__main__":
    for l in ("pt", "en"):
        render(l)
