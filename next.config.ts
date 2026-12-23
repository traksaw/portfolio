import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Proxies PostHog ingestion through our own domain so ad-blockers don't
  // strip analytics calls to a third-party host. See PostHogProvider.tsx.
  // In production on Netlify, the proxy rules in netlify.toml answer
  // /ingest first (force = true); these rewrites cover `next dev`.
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/array/:path*",
        destination: "https://us-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
