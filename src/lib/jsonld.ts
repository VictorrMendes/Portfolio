// Módulo puro (imports relativos com extensão) para rodar direto no node --test.
import { SITE } from "../content/site.ts";
import { skills } from "../content/skills.ts";
import { ui } from "../content/ui.ts";
import { LANG_TAG, homePath, type Lang } from "./i18n.ts";

const PERSON_ID = `${SITE.url}/#person`;
const WEBSITE_ID = `${SITE.url}/#website`;
const PROFILE_ID = `${SITE.url}/#profilepage`;

// Franq (fintech): empregador atual, conforme src/content/timeline.ts.
const WORKS_FOR = { "@type": "Organization", name: "Franq" } as const;

export function buildSiteJsonLd(lang: Lang = "pt") {
  const t = ui[lang].jsonld;
  const pageUrl = lang === "pt" ? SITE.url : `${SITE.url}${homePath(lang)}`;
  const LANG = LANG_TAG[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: SITE.name,
        jobTitle: t.jobTitle,
        url: SITE.url,
        image: `${SITE.url}/image_perfil.png`,
        description: t.description,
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
        "@id": `${WEBSITE_ID}-${lang}`,
        url: pageUrl,
        name: SITE.name,
        inLanguage: LANG,
        publisher: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${PROFILE_ID}-${lang}`,
        url: pageUrl,
        name: t.profileName,
        inLanguage: LANG,
        isPartOf: { "@id": `${WEBSITE_ID}-${lang}` },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };
}
