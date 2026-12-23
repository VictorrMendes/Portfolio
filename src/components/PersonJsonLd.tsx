import { buildSiteJsonLd } from "@/lib/jsonld";

const PersonJsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(buildSiteJsonLd()).replace(/</g, "\\u003c"),
    }}
  />
);

export default PersonJsonLd;
