import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [65, 75],
    deviceSizes: [360, 640, 768, 1024, 1280, 1600],
    imageSizes: [64, 128, 256, 384, 512],
  },
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
