import { PHASE_PRODUCTION_BUILD } from 'next/constants.js';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  // Static export has no image optimiser; sources are already sized and compressed.
  images: { unoptimized: true },
};

// The static site is written to dist/. Build only: `next dev` would put its cache in there too.
export default (phase) =>
  phase === PHASE_PRODUCTION_BUILD ? { ...nextConfig, distDir: 'dist' } : nextConfig;
