const withPWA = require("next-pwa")({
    dest: "public",
    register: true,
    skipWaiting: true,
    disable: process.env.NODE_ENV === "development", // Schakel uit tijdens dev
});

/** @type {import('next').NextConfig} */
const nextConfig = withPWA({
    eslint: { ignoreDuringBuilds: true },
    images: {
        domains: [
            // voeg hier je backend-host toe zonder protocol:
            "eindwerk-backend.ddev.site",
            // eventueel ook localhost tijdens dev:
            "localhost",
            "i0.wp.com",
            "api.belgiancheckin.be",
            "www.belgiancheckin.be",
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
});

module.exports = nextConfig;
