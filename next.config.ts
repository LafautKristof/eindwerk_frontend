/** @type {import('next').NextConfig} */
const nextConfig = {
    eslint: { ignoreDuringBuilds: true },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "res.cloudinary.com",
            },
        ],
    },
    reactStrictMode: false,
    // Proxy API requests in development to your AWS-hosted Laravel backend
};

module.exports = nextConfig;
