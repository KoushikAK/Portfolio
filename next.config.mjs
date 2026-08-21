/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/about',
        destination: '/koushik#about',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/koushik#contact',
        permanent: true,
      },
      {
        source: '/projects',
        destination: '/koushik#projects',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
