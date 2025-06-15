/** @type {import('next').NextConfig} */
const nextConfig = {
    eslint: { ignoreDuringBuilds: true },
    images: {
        domains: [
            // voeg hier je backend-host toe zonder protocol:
            "eindwerk-backend.ddev.site",
            // eventueel ook localhost tijdens dev:
            "localhost",
            "i0.wp.com",
        ],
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
