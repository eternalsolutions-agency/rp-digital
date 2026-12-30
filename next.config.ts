import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingIncludes: { "/api/guide-download": ["./assets/guides/reels-guide.enc"] },
  // Required by Next.js for the shared custom 404 with multiple root layouts.
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      {source:"/privacy",destination:"/privacy-policy",permanent:true},
      {source:"/cookie",destination:"/cookie-policy",permanent:true},
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Enforce the tested origin restrictions. Inline Next.js bootstrap
          // scripts and component styles still require unsafe-inline; a nonce
          // migration would change static rendering and must be planned separately.
          { key: "Content-Security-Policy", value: [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline'",
            "script-src-attr 'none'",
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data: blob:",
            "font-src 'self' data:",
            "connect-src 'self'",
            "media-src 'self' blob:",
            "worker-src 'self' blob:",
            "frame-src https://rp-digital-world.onrender.com https://*.cittacoupon.it https://www.facileprenotare.cloud",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'self'",
            "upgrade-insecure-requests",
          ].join("; ") },
        ],
      },
    ];
  },
};

export default nextConfig;
