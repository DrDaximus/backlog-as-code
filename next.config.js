
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    turbo: {
      root: '..',
    },
  },
};

module.exports = nextConfig;
