/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [], // Add external image domains here if needed
  },
  // Optimize for production
  swcMinify: true,
}

module.exports = nextConfig
