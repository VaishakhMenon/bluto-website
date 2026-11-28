import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // bluto.co sends people to www.bluto.co, except /.well-known/: Apple and
  // Google fetch the app-link files from the exact domain in the link
  // (https://bluto.co/share/...) and refuse them behind a redirect. This
  // replaces Vercel's domain-level redirect, which can't leave a path out.
  async redirects() {
    return [
      {
        source: "/:path((?!\\.well-known/).*)",
        has: [{ type: "host", value: "bluto.co" }],
        destination: "https://www.bluto.co/:path",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        // AASA must be served as application/json with no extension.
        // Next.js treats files in public/.well-known/ as static; we just
        // need to override the inferred content-type for the file.
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
      {
        source: "/.well-known/assetlinks.json",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
      {
        // Share-link landing pages must never be cached — they're
        // routinely tapped from messenger in-app browsers (WhatsApp,
        // Telegram, etc.) which ignore must-revalidate. no-store forces
        // a fresh fetch every time, so a deploy that rotates the JS
        // chunks is immediately visible to recipients.
        source: "/share/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, must-revalidate" },
          { key: "Pragma", value: "no-cache" },
          { key: "Expires", value: "0" },
        ],
      },
    ];
  },
};

export default nextConfig;
