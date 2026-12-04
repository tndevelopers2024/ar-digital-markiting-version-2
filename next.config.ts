import type { NextConfig } from "next";
const isDev = process.env.NODE_ENV === "development";
// No nonces: they would force every page to render dynamically. Next's inline
// bootstrap scripts and React's style attributes need 'unsafe-inline'; dev
// tooling also needs 'unsafe-eval'. Everything else must come from this origin.
const contentSecurityPolicy = [
 "default-src 'self'",
 `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
 "style-src 'self' 'unsafe-inline'",
 "img-src 'self' blob: data:",
 "font-src 'self'",
 "connect-src 'self'",
 "object-src 'none'",
 "base-uri 'self'",
 "form-action 'self'",
 "frame-ancestors 'none'",
].join("; ");
const nextConfig: NextConfig = {
 // Allow the LAN hostname used for local previews to load dev chunks and HMR.
 allowedDevOrigins: ["192.168.1.6"],
 serverExternalPackages: ["mongodb", "sharp"],
 poweredByHeader: false,
 async redirects() {
  return [
   { source: "/projects", destination: "/services/digital-marketing", permanent: true },
   { source: "/projects/:slug", destination: "/services/digital-marketing", permanent: true },
  ];
 },
 async headers() {
  return [{source:"/:path*",headers:[
   {key:"X-Content-Type-Options",value:"nosniff"},
   {key:"X-Frame-Options",value:"DENY"},
   {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
   {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"},
   // Browsers ignore this over plain HTTP, so local testing is unaffected.
   {key:"Strict-Transport-Security",value:"max-age=63072000"},
   {key:"Content-Security-Policy",value:contentSecurityPolicy},
  ]},
  // Files in public/ keep their names when replaced, so cache them for a day, not forever.
  {source:"/:folder(images|brand)/:path*",headers:[
   {key:"Cache-Control",value:"public, max-age=86400, stale-while-revalidate=604800"},
  ]}];
 },
};
export default nextConfig;
