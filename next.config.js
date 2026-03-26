/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['api.remove.bg'],
  },
  env: {
    REMOVE_BG_API_KEY: process.env.REMOVE_BG_API_KEY || 'YOUR_REMOVE_BG_API_KEY',
  },
}

module.exports = nextConfig
