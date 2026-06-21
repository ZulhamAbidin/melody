/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Mengarahkan request API dari frontend (port 3000) ke backend NestJS (port 4000)
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:4000/api/:path*',
      },
    ];
  },
};

module.exports = nextConfig;
