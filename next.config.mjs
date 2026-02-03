/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Cria a pasta "out" com HTML puro
  images: {
    unoptimized: true, // Necessário para imagens funcionarem na Hostinger sem servidor Node
  },
};

export default nextConfig;