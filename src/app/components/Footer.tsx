import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
    return (
        <footer className="fixed bottom-0 left-0 w-full bg-rose-900 text-white">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between py-4 px-6">
                {/* Link-lijst */}
                <nav className="flex space-x-4 mb-2 sm:mb-0">
                    <Link href="/">
                        <p className="hover:underline">Home</p>
                    </Link>
                    <Link href="/locationsgrid">
                        <p className="hover:underline">Locaties</p>
                    </Link>
                    <Link href="/categories">
                        <p className="hover:underline">Categorieën</p>
                    </Link>
                    <Link href="/contact">
                        <p className="hover:underline">Contact</p>
                    </Link>
                    <Link href="/privacy">
                        <p className="hover:underline">Privacy</p>
                    </Link>
                </nav>

                {/* Copyright */}
                <p className="text-sm">
                    © {new Date().getFullYear()} Belgian Checkin. Alle rechten
                    voorbehouden.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
