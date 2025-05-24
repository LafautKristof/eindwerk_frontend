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
    async rewrites() {
        return [
            {
                source: "/api/:path*",
                destination: `${process.env.NEXT_PUBLIC_AWS_BACKEND_URL}/api/:path*`,
            },
        ];
    },
};

module.exports = nextConfig;
