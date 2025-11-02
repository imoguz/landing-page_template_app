/** @type {import('next').NextConfig} */

// Internal URL for server-to-server calls (Docker network)
// Fallback to express service name if env not set.
const INTERNAL_API =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://express:8000';

const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  experimental: {
    serverActions: true,
  },

  // Browser -> Next (public) -> Express (internal)
  async rewrites() {
    return [
      // {
      //   source: '/api/:path*',
      //   destination: `${INTERNAL_API}/:path*`,
      // },
      { source: '/api/:path*', destination: 'http://express:8000/api/:path*' },
    ];
  },
};

export default nextConfig;
