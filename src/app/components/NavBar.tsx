// components/Navbar.tsx
"use client";

import { useUser } from "../context/UserContext";
import { useRouter } from "next/navigation";

export function Navbar() {
    const { user, loading } = useUser();

    if (loading) return <nav className="p-4 bg-gray-100">Loading…</nav>;

    return (
        <header className="p-4 bg-gray-100 flex justify-between items-center">
            <h1 className="text-xl font-bold">Mijn App</h1>
            {user ? (
                <form action="/api/logout" method="post" className="m-0">
                    <button
                        type="submit"
                        className="text-red-600 hover:underline"
                    >
                        Uitloggen
                    </button>
                </form>
            ) : (
                <a
                    href="/authenticate"
                    className="text-blue-600 hover:underline"
                >
                    Inloggen
                </a>
            )}
        </header>
    );
}
