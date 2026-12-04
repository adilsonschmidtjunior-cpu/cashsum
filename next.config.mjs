/** @type {import('next').NextConfig} */
// Exporta o site como arquivos estáticos (pasta "out") para hospedar no Cloudflare Pages.
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
