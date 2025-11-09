/** @type {import('next').NextConfig} */

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
const domain = apiUrl.replace(/^https?:\/\//, "").split("/api")[0];

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: domain,
      },
    ],
    unoptimized: false,
  },
  devIndicators: {
    buildActivity: false,
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
};

// Conditionally set the output based on the environment
if (process.env.NEXT_PUBLIC_ENABLE_SEO === "false") {
  nextConfig.output = "export";
}

export default nextConfig;
