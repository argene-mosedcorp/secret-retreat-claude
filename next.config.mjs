/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages: emit a fully static site to ./out (no Node/Edge server).
  output: "export",
  // Static hosting has no /_next/image optimizer endpoint; serve the imported files directly.
  images: {
    unoptimized: true,
  },
    compiler: {
  styledComponents: true,
},
};

export default nextConfig;


// compiler: {
//   styledComponents: true,
// },
