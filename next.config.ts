import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// ponytail: 'unsafe-inline' em script-src porque o Next injeta scripts inline e a página é estática (sem nonce por requisição). Troque por nonce via proxy se for exigir CSP estrita.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://*.clarity.ms https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.clarity.ms https://c.bing.com",
  "font-src 'self' data:",
  `connect-src 'self' https://*.clarity.ms https://c.bing.com${isDev ? " ws: wss:" : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: { globalNotFound: true },
  images: {
    qualities: [50, 75, 90],
  },
  // PT fica em / e /projetos/<slug>; internamente tudo vive em app/[lang]. EN fica em /en e /en/projects/<slug>.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/pt" },
        { source: "/projetos/:slug", destination: "/pt/projetos/:slug" },
        { source: "/en/projects/:slug", destination: "/en/projetos/:slug" },
      ],
    };
  },
  async redirects() {
    return [
      { source: "/pt", destination: "/", permanent: true },
      { source: "/pt/:path*", destination: "/:path*", permanent: true },
      { source: "/en/projetos/:slug", destination: "/en/projects/:slug", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
