/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  // Static export has no image optimiser; sources are already sized and compressed.
  images: { unoptimized: true },
};

export default nextConfig;
