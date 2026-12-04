import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: deploys anywhere (Vercel, GitHub Pages, Netlify).
  output: "export",
  images: { unoptimized: true },
  // Build time, so the prerendered events list already knows which events are past (no layout shift on load).
  env: { NEXT_PUBLIC_BUILT_AT: String(Date.now()) },
};

export default nextConfig;
