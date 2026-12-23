import { buildSiteJsonLd } from "@/lib/jsonld";
import type { Lang } from "@/lib/i18n";

const PersonJsonLd = ({ lang }: { lang: Lang }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(buildSiteJsonLd(lang)).replace(/</g, "\\u003c"),
    }}
  />
);

export default PersonJsonLd;
