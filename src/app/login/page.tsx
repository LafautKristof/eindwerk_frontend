// app/login/page.tsx
"use client";

import React, { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "../context/UserContext";

export default function LoginPage() {
    const { login, loading } = useUser();
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            await login(email, password);
            router.push("/");
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="p-8 max-w-md mx-auto space-y-4"
        >
            <h1 className="text-2xl font-bold">Login</h1>
            {error && <p className="text-red-600">{error}</p>}
            <input
                type="email"
                className="w-full border p-2 rounded"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <input
                type="password"
                className="w-full border p-2 rounded"
                placeholder="Wachtwoord"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <button
                type="submit"
                className="w-full bg-blue-600 text-white px-4 py-2 rounded"
                disabled={loading}
            >
                {loading ? "Even geduld…" : "Aanmelden"}
            </button>
        </form>
    );
}
