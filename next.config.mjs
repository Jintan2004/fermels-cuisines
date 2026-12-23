/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Every image in public/images is pre-optimised to WebP by scripts/prepare-assets.py.
    unoptimized: true,
  },
}

export default nextConfig
