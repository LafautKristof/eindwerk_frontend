// components/Navbar.tsx
"use client";

import { useUser } from "../context/UserContext";

export function Navbar() {
    const { user, logout, loading } = useUser();

    if (loading) return <nav className="p-4 bg-gray-100">Loading…</nav>;

    return (
        <nav className="p-4 bg-gray-100 flex justify-between items-center">
            <span>🌍 Mijn App</span>
            {user ? (
                <div className="flex items-center space-x-4">
                    <span>Welkom, {user.name}!</span>
                    <button onClick={logout} className="underline">
                        Logout
                    </button>
                </div>
            ) : (
                <a href="/login" className="underline">
                    Login
                </a>
            )}
        </nav>
    );
}
