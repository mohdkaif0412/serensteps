import { execSync } from "node:child_process";
import type { NextConfig } from "next";

/**
 * The date the site's hand-written copy last changed, fixed at build time.
 *
 * The sitemap and llms.txt regenerate every few minutes, so reading "now" at
 * render time made every static page claim it had just been modified — and
 * search engines learn to ignore a sitemap whose `lastmod` always moves.
 * Precedence: an explicit SITE_LAST_MODIFIED, then the commit being built,
 * then the build itself (Docker images ship without .git).
 */
function siteLastModified(): string {
  const fromEnv = process.env.SITE_LAST_MODIFIED?.trim();
  if (fromEnv) return fromEnv;
  try {
    const commitDate = execSync("git log -1 --format=%cI", {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
    if (commitDate) return commitDate;
  } catch {
    // No git (Docker build context) — fall through to the build time.
  }
  return new Date().toISOString();
}

/**
 * Response headers for every route.
 *
 * Deliberately *not* a full Content-Security-Policy: Next's inline bootstrap
 * scripts, the admin's Cloudinary upload widget, the click-to-load Google Maps
 * iframe and Tiptap would all need carefully tested allowances, and a wrong
 * CSP breaks pages silently. The only CSP directive sent is `frame-ancestors`
 * (clickjacking), which can't affect what this site itself loads. The next
 * step is a `Content-Security-Policy-Report-Only` policy, tightened from its
 * reports before it is ever enforced.
 */
// Browser features the public site never uses. `fullscreen` and
// `picture-in-picture` stay allowed for the intro video's own controls.
const UNUSED_FEATURES = [
  "accelerometer",
  "bluetooth",
  "browsing-topics",
  "display-capture",
  "geolocation",
  "gyroscope",
  "hid",
  "magnetometer",
  "midi",
  "payment",
  "serial",
  "usb",
];
// The admin's Cloudinary upload widget offers "Camera" as an image source,
// from its own iframe — so /admin allows camera and microphone to that origin
// only. Everywhere else they are off.
const CLOUDINARY_WIDGET = '"https://upload-widget.cloudinary.com"';
const permissionsPolicy = (cameraAndMic: string) =>
  [
    ...UNUSED_FEATURES.map((feature) => `${feature}=()`),
    `camera=${cameraAndMic}`,
    `microphone=${cameraAndMic}`,
  ].join(", ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: permissionsPolicy("()") },
  // Clickjacking: only this site may frame its pages. X-Frame-Options for
  // older browsers, frame-ancestors for current ones. (This governs who may
  // frame *us*; the Google Maps iframe on our pages is unaffected.)
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  // Matches Vercel's default, so the Docker deployment sends it too. No
  // `includeSubDomains`: the domain also carries the practice's mailbox, and
  // a mail provider's webmail or autodiscover host on a subdomain may not
  // serve HTTPS. No `preload`, which is hard to undo.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  // Emit a self-contained server bundle (`.next/standalone`) so the Docker
  // runner stage can ship without node_modules. Harmless on Vercel.
  output: "standalone",
  // Don't advertise the framework in an `x-powered-by` header.
  poweredByHeader: false,
  // Inlined at build, so every render of this deployment agrees on one date.
  env: {
    SITE_LAST_MODIFIED: siteLastModified(),
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Later rules win for the same key: re-allow the upload widget's camera.
      {
        source: "/admin/:path*",
        headers: [
          {
            key: "Permissions-Policy",
            value: permissionsPolicy(`(self ${CLOUDINARY_WIDGET})`),
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // www → apex, permanently. Vercel's domain setting already redirects,
      // but with a 307 (temporary); this keeps it a 308 even if that setting
      // is changed, and covers a non-Vercel host (Docker) too.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.serenesteps.net" }],
        destination: "https://serenesteps.net/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      // Instant dev placeholders
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      // Curated free photography
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
      // Admin uploads
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;
