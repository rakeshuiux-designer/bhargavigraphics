/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/package-printing', destination: '/packaging-cardboard-bulk-printing', permanent: true },
      { source: '/cardboard-box-printing', destination: '/packaging-cardboard-bulk-printing', permanent: true },
      { source: '/pharmaceutical-carton-printing', destination: '/packaging-cardboard-bulk-printing', permanent: true },
      { source: '/single-colour-printing', destination: '/screen-printing', permanent: true },
      { source: '/multi-colour-printing', destination: '/brochure-printing', permanent: true },
    ];
  },
};

export default nextConfig;
