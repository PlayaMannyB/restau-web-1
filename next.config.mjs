/** Next.js config. Defaults used; add images.domains or other options here if needed. */
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  reactStrictMode: false,
  experimental: {
    optimizePackageImports: ["react-icons", "lucide-react", "framer-motion"],
  },
};

export default nextConfig;
