/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Ensure all pages are treated as client components
  reactStrictMode: true,
};

module.exports = nextConfig;