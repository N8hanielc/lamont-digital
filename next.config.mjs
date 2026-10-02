/** @type {import('next').NextConfig} */
const nextConfig = {
  // Builds the whole site as plain HTML/CSS/JS into the /out folder,
  // so it can be hosted for free on Vercel, Netlify, Cloudflare Pages or GitHub Pages.
  output: "export",

  // Required for static export: next/image can't resize images without a server.
  // (Tip: export your photos at a sensible size, e.g. 2000px wide, before adding them.)
  images: { unoptimized: true },

  // Creates /work/index.html instead of /work.html — works on every static host.
  trailingSlash: true,
};

export default nextConfig;
