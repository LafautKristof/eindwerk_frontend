// src/components/AvatarMenu.tsx
"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useUser } from "@/app/context/UserContext";

export default function AvatarMenu() {
    const { user, logout, loading } = useUser();
    const [menuOpen, setMenuOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    const imageSrc = user?.path_image_profile
        ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${user.path_image_profile}`
        : "/guest_picture.png";

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setMenuOpen((o) => !o)}
                className="w-20 h-20 rounded-full border-2 border-amber-800 hover:border-blue-500 transition-colors duration-200 bg-white flex items-center justify-center overflow-hidden focus:outline-none"
            >
                {loading ? (
                    <div className="w-full h-full bg-gray-200 animate-pulse rounded-full" />
                ) : user?.path_image_profile ? (
                    <Image
                        key={user?.path_image_profile ?? "guest"}
                        src={imageSrc}
                        alt={user?.name ?? "Profielfoto"}
                        width={50}
                        height={50}
                        className="w-full h-full object-cover"
                        priority={true}
                    />
                ) : (
                    <Image
                        src="/guest_picture.png"
                        alt="Profielfoto guest"
                        width={50}
                        height={50}
                        className="w-full h-full object-cover rounded-full"
                        priority
                    />
                )}
            </button>
            {menuOpen && (
                <div className="absolute top-0 right-full mr-2 w-48 bg-white text-black dark:bg-gray-800 dark:text-white rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                    <nav className="flex flex-col p-4 space-y-2">
                        <Link href="/" onClick={() => setMenuOpen(false)}>
                            <p className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-2 py-1 transition-colors duration-200">
                                Home
                            </p>
                        </Link>
                        <Link
                            href="/locationsgrid"
                            onClick={() => setMenuOpen(false)}
                        >
                            <p className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-2 py-1 transition-colors duration-200">
                                Locaties
                            </p>
                        </Link>
                        <Link
                            href="/categories"
                            onClick={() => setMenuOpen(false)}
                        >
                            <p className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-2 py-1 transition-colors duration-200">
                                Categorieën
                            </p>
                        </Link>

                        {user ? (
                            <>
                                <Link
                                    href="/locations"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <p className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-2 py-1 transition-colors duration-200">
                                        Map
                                    </p>
                                </Link>
                                <Link
                                    href="/dashboard"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <p className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-2 py-1 transition-colors duration-200">
                                        Dashboard
                                    </p>
                                </Link>
                                <Link
                                    href="/ranking"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <p className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-2 py-1 transition-colors duration-200">
                                        Ranking
                                    </p>
                                </Link>
                                <Link
                                    href="/users"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <p className="text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-2 py-1 transition-colors duration-200">
                                        Gebruikers
                                    </p>
                                </Link>
                                <button
                                    onClick={() => {
                                        logout();
                                        setMenuOpen(false);
                                    }}
                                    className="text-[var(--rust)] text-left hover:underline px-2 py-1"
                                >
                                    Uitloggen
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <p className="hover:bg-gray-100 rounded px-2 py-1">
                                        Inloggen
                                    </p>
                                </Link>
                                <Link
                                    href="/register"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <p className="hover:bg-gray-100 rounded px-2 py-1">
                                        Registreren
                                    </p>
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            )}
        </div>
    );
}
