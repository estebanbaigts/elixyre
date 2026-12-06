import type { NextConfig } from 'next';

// Export statique : le site est servi par Cloudflare (Workers, ressources statiques).
// Le seul code serveur est le Worker du formulaire de contact (dossier worker/).
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
