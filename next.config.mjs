const isDev = process.env.NODE_ENV !== "production";
// Vercel's toolbar and comments, injected on preview deployments only.
const toolbar = process.env.VERCEL_ENV === "preview" ? " https://vercel.live" : "";

/**
 * What pages may load. Everything comes from this site except the YouTube
 * player (click to play, privacy-enhanced domain). Scripts and styles allow
 * inline code because Next.js inlines its page data, the intro runs from an
 * inline <script> in <head>, and components set style attributes; pages are
 * prerendered, so per-request nonces are not an option. Vercel Analytics and
 * Speed Insights load from same-site paths Vercel picks at build time (not a
 * fixed /_vercel/ path), so they need 'self' and nothing narrower. The dev
 * server also needs eval for fast refresh.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${toolbar}`,
  `style-src 'self' 'unsafe-inline'${toolbar}`,
  `img-src 'self' data: blob:${toolbar}${toolbar && " https://vercel.com"}`,
  `font-src 'self'${toolbar}${toolbar && " https://assets.vercel.com"}`,
  "media-src 'self'",
  `connect-src 'self'${toolbar}${toolbar && " wss://ws-us3.pusher.com"}`,
  `frame-src https://www.youtube-nocookie.com${toolbar}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  // Only features the site never uses; the YouTube player's own permissions are left alone.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The browser tests build into their own folder so they can run while
  // `bun run dev` is using .next (see playwright.config.ts).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // One address for the whole site: www redirects to the bare domain, path and query kept, so
  // search engines see one site instead of two copies. Vercel's domain settings can do the same;
  // here it can't be undone by a dashboard change. Keep in step with siteUrl in src/data/portfolio.ts.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.francisco-tuozzo.com" }],
        destination: "https://francisco-tuozzo.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Not on the résumé PDFs: Chrome shows a PDF through its own viewer, which object-src 'none' would block.
      {
        source: "/:path((?!.*\\.pdf$).*)",
        headers: [{ key: "Content-Security-Policy", value: contentSecurityPolicy }],
      },
    ];
  },
};

export default nextConfig;
