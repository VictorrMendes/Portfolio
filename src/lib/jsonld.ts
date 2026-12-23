// Módulo puro (imports relativos com extensão) para rodar direto no node --test.
import { SITE } from "../content/site.ts";
import { skills } from "../content/skills.ts";

const PERSON_ID = `${SITE.url}/#person`;
const WEBSITE_ID = `${SITE.url}/#website`;
const PROFILE_ID = `${SITE.url}/#profilepage`;
const LANG = "pt-BR";

// Franq (fintech): empregador atual, conforme src/content/timeline.ts.
const WORKS_FOR = { "@type": "Organization", name: "Franq" } as const;

export function buildSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: SITE.name,
        jobTitle: SITE.jobTitle,
        url: SITE.url,
        image: `${SITE.url}/image_perfil.png`,
        description: `${SITE.jobTitle} em Juatuba, MG. Desenvolve aplicações web e mobile com React, Next.js, TypeScript e Python/Django.`,
        sameAs: [SITE.github, SITE.linkedin],
        knowsAbout: skills.map((s) => s.s),
        worksFor: WORKS_FOR,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Juatuba",
          addressCountry: "BR",
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE.url,
        name: SITE.name,
        inLanguage: LANG,
        publisher: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": PROFILE_ID,
        url: SITE.url,
        name: `${SITE.name} | ${SITE.jobTitle}`,
        inLanguage: LANG,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };
}
