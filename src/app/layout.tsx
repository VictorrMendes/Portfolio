import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionConfig } from "framer-motion";
import { SITE } from "@/content/site";
import PersonJsonLd from "@/components/PersonJsonLd";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans-pv" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif-pv" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-pv" });

export const metadata: Metadata = {
  title: 'Victor Mendes | Engenheiro de Software Full Stack',
  description: 'Portfólio de Victor Mendes de Souza. Engenheiro de software full stack especializado em React, Next.js, TypeScript, Python e Django.',
  keywords: [
    'Victor Mendes',
    'Victor Mendes de Souza',
    'Fullstack Developer',
    'React',
    'Next.js',
    'Portfólio Victor Mendes',
    'Desenvolvedor Juatuba',
    'Desenvolvedor Fullstack'
  ],
  authors: [{ name: 'Victor Mendes' }],
  creator: 'Victor Mendes',
  metadataBase: new URL(SITE.url),
  alternates: { canonical: '/' },
  other: {
    'theme-color': '#0a0908',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE.url,
    title: 'Victor Mendes | Engenheiro de Software Full Stack',
    description: 'Aplicações web de ponta a ponta, do back-end ao front-end, com React, Next.js, Python e Django.',
    siteName: 'Victor Mendes Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Victor Mendes | Engenheiro de Software Full Stack',
    description: 'Aplicações web de ponta a ponta, do back-end ao front-end, com React, Next.js, Python e Django.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" style={{ colorScheme: "dark" }}>
      <body className={`${sans.variable} ${serif.variable} ${mono.variable} antialiased min-h-screen relative`}>
        <PersonJsonLd />

        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-md focus:border focus:border-[rgba(242,237,228,0.18)] focus:bg-[#12100e] focus:px-4 focus:py-2 focus:text-sm focus:text-[#f2ede4]"
        >
          Pular para o conteúdo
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
