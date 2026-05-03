/** @type {import('next').NextConfig} */
const nextConfig = {
  // Variáveis de ambiente obrigatórias — a build falha se estiverem ausentes
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
};

module.exports = nextConfig;
