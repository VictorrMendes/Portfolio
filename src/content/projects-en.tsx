import type { ReactNode } from "react";
import { WRAP, H, UL, B } from "@/content/project-styles";
import PsiqueDemo from "@/components/home/demos/PsiqueDemo";
import FinanceDemo from "@/components/home/demos/FinanceDemo";
import EntrelinhasDemo from "@/components/home/demos/EntrelinhasDemo";

/* Versão em inglês dos textos dos projetos (chave = slug). O que não está aqui cai no português. */
export const projectsEn: Record<string, { shortDesc: string; content: ReactNode; demo?: ReactNode }> = {
  psique: {
    demo: <PsiqueDemo lang="en" />,
    shortDesc: "Management platform for psychology clinics: scheduling, clinical records, session packages and billing, with a Django API and a Next.js interface.",
    content: (
      <div className={WRAP}>
        <p>Psychologists often track patients, schedules and payments in spreadsheets and scattered messages, which makes it hard to know who has overdue sessions, what has been paid and what was covered in each appointment. Psique brings all of that into a single system.</p>

        <h4 className={H}>What it does</h4>
        <ul className={UL}>
          <li><strong className={B}>Patients:</strong> full registration with intake form and history.</li>
          <li><strong className={B}>Schedule:</strong> appointments with status and format (in person or online).</li>
          <li><strong className={B}>Clinical records:</strong> per-session clinical notes with restricted access.</li>
          <li><strong className={B}>Session packages:</strong> prepaid sessions with usage and expiry tracking.</li>
          <li><strong className={B}>Billing:</strong> payments, automatic receipts and a monthly balance.</li>
          <li><strong className={B}>Dashboard:</strong> a consolidated view with clinical alerts and indicators.</li>
        </ul>

        <h4 className={H}>Front-end</h4>
        <ul className={UL}>
          <li><strong className={B}>Interface:</strong> Next.js 15 (App Router) with React 19, TypeScript and Tailwind, organized by domain: patients, schedule, records, packages and billing.</li>
          <li><strong className={B}>Layers:</strong> screen components are kept apart from a service layer that handles API access and dashboard data aggregation.</li>
          <li><strong className={B}>Session:</strong> the browser never talks to the back-end directly. Next.js route handlers act as a proxy, keep the tokens in httpOnly cookies and renew access automatically.</li>
        </ul>

        <h4 className={H}>Back-end</h4>
        <ul className={UL}>
          <li><strong className={B}>API:</strong> REST on Django 5 and Django REST Framework, with JWT authentication (access and refresh) and every route protected by default.</li>
          <li><strong className={B}>Data isolation:</strong> each psychologist sees only their own patients, appointments, records and payments. The filter lives in a base ViewSet, so no new screen ships without it.</li>
          <li><strong className={B}>Validation:</strong> rules in the serializers, such as rejecting an appointment tied to another psychologist&apos;s patient, and monetary values stored as decimals, never floats.</li>
          <li><strong className={B}>Business rules on the server:</strong> scheduling a single session or selling a package creates the matching charge inside a transaction, and a package&apos;s remaining sessions are computed by the API.</li>
          <li><strong className={B}>Database:</strong> models with created/updated timestamps, indexes for the most common queries (psychologist and date) and PostgreSQL in production.</li>
        </ul>

        <h4 className={H}>Architecture and quality</h4>
        <ul className={UL}>
          <li><strong className={B}>Organization:</strong> models, serializers, views and routes separated by responsibility, with sensitive configuration coming from environment variables.</li>
          <li><strong className={B}>Tests:</strong> 40 automated back-end tests, both unit and integration, and Jest with Testing Library on the front-end.</li>
          <li><strong className={B}>Delivery:</strong> Docker Compose with PostgreSQL, Django served by Gunicorn and Next.js in standalone mode.</li>
        </ul>
      </div>
    ),
  },
  financevm: {
    demo: <FinanceDemo lang="en" />,
    shortDesc: "A personal finance manager with an assets dashboard, charts and a payment calendar. Next.js 15 + TypeScript + Django. Deployed on Vercel.",
    content: (
      <div className={WRAP}>
        <p>Seeing where your money goes takes more than logging expenses: you need your real balance, what is still due and how much you have set aside. FinanceVM is a progressive web app (PWA) for personal finance, with a fintech-style interface designed mobile-first.</p>

        <h4 className={H}>What it does</h4>
        <ul className={UL}>
          <li><strong className={B}>Dashboard:</strong> net balance with a month projection, reserves and a consolidated view of income, expenses and credit card.</li>
          <li><strong className={B}>Payment calendar:</strong> alerts for overdue bills, bills due today and upcoming ones.</li>
          <li><strong className={B}>Transactions:</strong> quick entry of income, expenses and card bills, with categories, banks, cards and savings pots.</li>
          <li><strong className={B}>Reports:</strong> spending breakdown by category and a consumption ranking.</li>
          <li><strong className={B}>PWA:</strong> installable on Android and iOS, with a service worker (Workbox).</li>
        </ul>

        <h4 className={H}>Front-end</h4>
        <ul className={UL}>
          <li><strong className={B}>Interface:</strong> Next.js (App Router) with TypeScript and Tailwind v4, mobile-first, and charts built with Recharts.</li>
          <li><strong className={B}>Organization:</strong> one route per product area (dashboard, transactions, cards, bills, savings pots, categories, banks, reports and profile).</li>
          <li><strong className={B}>API access:</strong> a single client centralizes the calls and sends the session by cookie. On a 401 it tries to renew access once and repeats the request. If renewal fails, it ends the session and goes back to login.</li>
          <li><strong className={B}>Browser security:</strong> the front-end does not store the token: local storage only holds a session indicator.</li>
        </ul>

        <h4 className={H}>Back-end</h4>
        <ul className={UL}>
          <li><strong className={B}>API:</strong> REST on Django, running in production and consumed by the front-end. The repository is private because it holds business rules and personal data.</li>
          <li><strong className={B}>Authentication:</strong> JWT with refresh tokens, plus profile and password reset flows.</li>
        </ul>

        <h4 className={H}>Architecture and quality</h4>
        <ul className={UL}>
          <li><strong className={B}>Separation:</strong> the front-end and the API are independent projects, connected only by the REST contract.</li>
          <li><strong className={B}>Delivery:</strong> front-end on Vercel and API published separately, each with its own deploy.</li>
        </ul>
      </div>
    ),
  },
  entrelinhas: {
    demo: <EntrelinhasDemo lang="en" />,
    shortDesc: "A bilingual book reader for Android. Tap a word and the translation comes in the sense of the sentence, with AI to explain passages and listening practice.",
    content: (
      <div className={WRAP}>
        <p>Reading in the original is the best language practice, but stopping to open a dictionary is tiring. A regular translator also gets the meaning wrong: in &quot;a bright cold day&quot;, <em>bright</em> means &quot;clear&quot;, not &quot;shiny&quot;. Entrelinhas translates the word by looking at the whole sentence.</p>

        <h4 className={H}>What it does</h4>
        <ul className={UL}>
          <li><strong className={B}>Reading:</strong> EPUB, FB2, PDF and TXT, with offline OCR for scanned PDFs.</li>
          <li><strong className={B}>Translation:</strong> online (Gemini) or offline (ML Kit), plus an interlinear mode that shows each sentence&apos;s translation right below it.</li>
          <li><strong className={B}>Explain:</strong> AI comments on the meaning in context, the grammar, and gives a fresh example.</li>
          <li><strong className={B}>Listening:</strong> read-aloud, dictation and a pronunciation score.</li>
          <li><strong className={B}>Vocabulary:</strong> spaced repetition (Leitner) and export to Anki.</li>
          <li><strong className={B}>Habit:</strong> daily goals, streaks, XP and achievements. Each book gets a CEFR level estimated by AI.</li>
        </ul>

        <h4 className={H}>Front-end</h4>
        <ul className={UL}>
          <li><strong className={B}>Android:</strong> native app in Kotlin with Jetpack Compose, for Android 7 or later, with translation and OCR that work offline.</li>
          <li><strong className={B}>Web:</strong> there is also an installable web version (PWA), built with React and Vite and designed for phones.</li>
          <li><strong className={B}>Sync:</strong> books, progress, vocabulary and highlights follow the account across devices, and conflicts are resolved by the most recent change to each record.</li>
        </ul>

        <h4 className={H}>Back-end</h4>
        <ul className={UL}>
          <li><strong className={B}>API:</strong> TypeScript with Fastify and SQLite, split into modules: authentication, translation, sync, books and error reports. Numbered SQL migrations, applied on startup.</li>
          <li><strong className={B}>Authentication:</strong> an anonymous account per device and an email account, with scrypt passwords and JWT. Login answers the same for an unknown email and a wrong password, locks temporarily after repeated failures and limits requests per IP. Password recovery uses a limited-use code.</li>
          <li><strong className={B}>Validation and errors:</strong> input validated by schema on every route and errors always in the same format, without exposing internals.</li>
          <li><strong className={B}>Resilient AI:</strong> if the main model is slow or refuses, the request goes to a fallback model and the first answer wins. There is a daily quota per account and a translation cache, so the same translation is never paid for twice.</li>
          <li><strong className={B}>Operations:</strong> health check, structured logs, graceful shutdown and crash reports sent from the app for diagnosis.</li>
        </ul>

        <h4 className={H}>Architecture and quality</h4>
        <ul className={UL}>
          <li><strong className={B}>Organization:</strong> app and API are separate, each split by feature, with business rules kept out of the interface.</li>
          <li><strong className={B}>Tests:</strong> 21 back-end tests, 25 on Android (including UI, without an emulator) and tests on the web version.</li>
          <li><strong className={B}>Pipeline:</strong> CI on GitHub Actions with lint, types, tests and build, a release APK per PR, CodeQL and Dependabot.</li>
        </ul>
      </div>
    ),
  },
  "amazonas-films": {
    shortDesc: "Corporate landing page in React with a dynamic quote request form.",
    content: (
      <div className={WRAP}>
        <p>Corporate landing page for Amazonas Filmes e Adesivos, built in React, focused on presenting services, a project gallery, testimonials and a contact form for quote requests.</p>

        <h4 className={H}>Project overview</h4>
        <p>The project is a single-page application with smooth scrolling between sections. The main texts and data live in a single JSON file, which makes future maintenance easier.</p>

        <h4 className={H}>Features and integrations</h4>
        <ul className={UL}>
          <li><strong className={B}>EmailJS:</strong> direct integration on the front-end to send quote emails without needing a dedicated back-end.</li>
          <li><strong className={B}>Interactive carousel:</strong> React Slick and Yet Another React Lightbox power an immersive portfolio gallery.</li>
          <li><strong className={B}>Hybrid styling:</strong> custom CSS combined with the solid base of Bootstrap and Font Awesome icons.</li>
        </ul>
      </div>
    ),
  },
  "predserv-engenharia": {
    shortDesc: "Corporate landing page focused on conversion, a portfolio of works and high speed.",
    content: (
      <div className={WRAP}>
        <p>Corporate website built for a real client (Predserv Engenharia & Reformas Civis), focused on presenting services, social proof and capturing contacts.</p>

        <h4 className={H}>Project overview</h4>
        <ul className={UL}>
          <li><strong className={B}>Conversion focus:</strong> a UX structure designed to convey credibility and make it easy to request quotes (leads).</li>
          <li><strong className={B}>Decoupled content:</strong> a maintenance-oriented architecture where all content (texts, testimonials, services) lives in one isolated file (`content.ts`), so it can be updated without touching components.</li>
          <li><strong className={B}>Current stack:</strong> built on the latest web tooling (Next.js 16 App Router and React 19).</li>
        </ul>
      </div>
    ),
  },
  khonshu: {
    shortDesc: "A personal AI assistant that runs 100% locally, with persistent memory, RAG and a plugin architecture. The LLM is a swappable service, not the center of the system.",
    content: (
      <div className={WRAP}>
        <p>A personal &quot;cognitive operating system&quot;: it centralizes knowledge, runs actions and learns from use. It runs locally and no data leaves the server without permission.</p>

        <h4 className={H}>Design principles</h4>
        <ul className={UL}>
          <li><strong className={B}>Modularity:</strong> every component can be replaced without affecting the others.</li>
          <li><strong className={B}>Local-first:</strong> data stays on your own server.</li>
          <li><strong className={B}>Decoupled AI:</strong> swapping the model or the database must not break the system&apos;s capabilities.</li>
          <li><strong className={B}>Observability:</strong> everything that happens is recorded, measurable and auditable.</li>
        </ul>

        <h4 className={H}>Architecture</h4>
        <ul className={UL}>
          <li><strong className={B}>API and interface:</strong> FastAPI on the back-end and Next.js on the front-end (chat, dashboard, tasks and inbox).</li>
          <li><strong className={B}>Memory:</strong> semantic search over PostgreSQL with pgvector.</li>
          <li><strong className={B}>Plugins:</strong> contract-based integrations, with workflows, home automation and documents.</li>
          <li><strong className={B}>Documentation:</strong> domain model, events, a plugin SDK and ADRs.</li>
          <li><strong className={B}>Real constraint:</strong> it runs on a 16 GB laptop, so the architecture is designed around models of about 8B parameters.</li>
        </ul>
      </div>
    ),
  },
  catmap: {
    shortDesc: "A collaborative app to map stray cats: photo, GPS and traits on a shared map that also works as a showcase for adoption.",
    content: (
      <div className={WRAP}>
        <p>Stray cat sightings (&quot;I saw a tabby on the corner&quot;) get lost. Without a record, nobody knows whether it is the same cat or who could adopt it. CatMap turns those sightings into a structured, collaborative map.</p>

        <h4 className={H}>What it does</h4>
        <ul className={UL}>
          <li><strong className={B}>Registration:</strong> add a cat with a photo, location and traits.</li>
          <li><strong className={B}>Shared map:</strong> search by proximity.</li>
          <li><strong className={B}>Account:</strong> sign in with email or Google, and notifications.</li>
        </ul>

        <h4 className={H}>Architecture</h4>
        <ul className={UL}>
          <li><strong className={B}>Cross-platform:</strong> a single codebase for iOS and Android, with Expo Router and strict TypeScript.</li>
          <li><strong className={B}>Geo queries:</strong> geohash on Firestore (geofire-common).</li>
          <li><strong className={B}>Zero cost:</strong> Firebase on the free tier and images on Cloudinary via REST.</li>
          <li><strong className={B}>Organization:</strong> global state with Zustand and a service layer separated from the interface.</li>
        </ul>
      </div>
    ),
  },
  "oracle-fin": {
    shortDesc: "Full stack financial analysis platform integrating Brapi, Yahoo Finance and OpenFinData. JWT authentication and configurable alerts.",
    content: (
      <div className={WRAP}>
        <p>A full stack financial analysis platform that integrates multiple market data sources (Brapi, Yahoo Finance, OpenFinData) to bring quotes, indicators and personal finances together in one place.</p>

        <h4 className={H}>Technical details</h4>
        <ul className={UL}>
          <li><strong className={B}>Authentication:</strong> secure JWT login with a refresh token flow.</li>
          <li><strong className={B}>Configurable alerts:</strong> custom notifications per asset and financial indicator.</li>
          <li><strong className={B}>Data integration:</strong> consolidates quotes and indicators from three sources (Brapi, Yahoo Finance and OpenFinData) in one place.</li>
          <li><strong className={B}>Stack:</strong> React + TypeScript front-end consuming a REST API in Python/Django with PostgreSQL.</li>
        </ul>
      </div>
    ),
  },
  casamento: {
    shortDesc: "Wedding website with a personal invitation link per guest, RSVP, a gift list with Pix contributions and an admin panel.",
    content: (
      <div className={WRAP}>
        <p>A wedding site where each guest reaches everything through a unique personal link, with no password and no public page.</p>

        <h4 className={H}>What it does</h4>
        <ul className={UL}>
          <li><strong className={B}>Personal invitation:</strong> an unguessable link that shows only the events the guest was invited to. RSVP options change according to the invitation.</li>
          <li><strong className={B}>Gift list:</strong> physical items and Pix contributions, with each reservation tied to the guest.</li>
          <li><strong className={B}>Couple&apos;s dashboard:</strong> login, RSVP statistics and guest and gift management.</li>
        </ul>

        <h4 className={H}>Architecture</h4>
        <ul className={UL}>
          <li><strong className={B}>Next.js 16:</strong> Server Components for reads and Server Actions for every write.</li>
          <li><strong className={B}>Authentication:</strong> scrypt hashing with constant-time comparison and a signed (HMAC), httpOnly session cookie.</li>
          <li><strong className={B}>Server-side validation:</strong> RSVP options are recomputed from the database and never come from the form.</li>
          <li><strong className={B}>Concurrency:</strong> gift reservation is atomic, so two guests cannot reserve the same item.</li>
          <li><strong className={B}>Deploy:</strong> Docker Compose (app + PostgreSQL) with persistent volumes.</li>
        </ul>
      </div>
    ),
  },
  leituraxp: {
    shortDesc: "A book finder with authentication that consumes external literature APIs.",
    content: (
      <div className={WRAP}>
        <p>A book finder that lets you see details and synopses of many works, using the Google Books API. Built to combine my passions for reading and programming.</p>

        <h4 className={H}>Technical details</h4>
        <ul className={UL}>
          <li><strong className={B}>State management:</strong> React Context API for global authentication state, persisted in LocalStorage.</li>
          <li><strong className={B}>Protected routes:</strong> Next.js Middleware blocks access to internal areas without an active session.</li>
          <li><strong className={B}>Data fetching:</strong> manual control of states (`isLoading`, `isError`, `data`) using plain Fetch and useEffect, without third-party libraries.</li>
          <li><strong className={B}>UI/UX:</strong> modern componentization based on shadcn/ui.</li>
        </ul>
      </div>
    ),
  },
};
