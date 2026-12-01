/** @type {import('next').NextConfig} */
// GitHub Pages serves project sites from /<repo>, so the build needs a basePath.
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH; locally it stays empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  reactStrictMode: true,
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
