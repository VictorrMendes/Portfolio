import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionConfig } from "framer-motion";
import { SITE } from "@/content/site";
import { ui } from "@/content/ui";
import { LANGS, LANG_TAG, OG_LOCALE, homePath, isLang, type Lang } from "@/lib/i18n";
import PersonJsonLd from "@/components/PersonJsonLd";
import "../globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans-pv" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif-pv" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-pv" });

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

const langOf = (v: string): Lang => (isLang(v) ? v : "pt");

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langOf((await params).lang);
  const t = ui[lang].meta;
  const url = lang === "pt" ? SITE.url : `${SITE.url}${homePath(lang)}`;
  return {
    title: t.title,
    description: t.description,
    keywords: [
      'Victor Mendes',
      'Victor Mendes de Souza',
      'Fullstack Developer',
      'React',
      'Next.js',
      lang === "pt" ? 'Portfólio Victor Mendes' : 'Victor Mendes Portfolio',
      lang === "pt" ? 'Desenvolvedor Juatuba' : 'Full Stack Software Engineer',
      lang === "pt" ? 'Desenvolvedor Fullstack' : 'Full Stack Developer Brazil',
    ],
    authors: [{ name: 'Victor Mendes' }],
    creator: 'Victor Mendes',
    metadataBase: new URL(SITE.url),
    alternates: {
      canonical: homePath(lang),
      languages: { 'pt-BR': homePath("pt"), en: homePath("en"), 'x-default': homePath("pt") },
    },
    other: { 'theme-color': '#0a0908' },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE[lang === "pt" ? "en" : "pt"],
      url,
      title: t.title,
      description: t.ogDescription,
      siteName: 'Victor Mendes Portfolio',
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.ogDescription },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  // lang inválido cai em PT; a página responde 404 (notFound) nesse caso
  const lang = langOf((await params).lang);
  return (
    <html lang={LANG_TAG[lang]} style={{ colorScheme: "dark" }}>
      <body className={`${sans.variable} ${serif.variable} ${mono.variable} antialiased min-h-screen relative`}>
        <PersonJsonLd lang={lang} />

        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-md focus:border focus:border-[rgba(242,237,228,0.18)] focus:bg-[#12100e] focus:px-4 focus:py-2 focus:text-sm focus:text-[#f2ede4]"
        >
          {ui[lang].skipLink}
        </a>

        <MotionConfig reducedMotion="user">
          {children}
        </MotionConfig>

        <Analytics />

        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=npm";
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "yc3w7u40o9");`}
        </Script>
      </body>
    </html>
  );
}
