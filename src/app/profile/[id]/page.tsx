// app/profile/[id]/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "../../context/UserContext";
import type { User } from "../../type";
import Link from "next/link";

export default function ProfilePage({ params }: { params: { id: string } }) {
    const { id } = params;
    const router = useRouter();
    const { user: me, loading } = useUser();
    const [profile, setProfile] = useState<User | null>(null);
    const [error, setError] = useState<string | null>(null);

    // 1) Als we klaar zijn met inladen en er is geen ingelogde gebruiker, push naar login
    useEffect(() => {
        if (!loading && !me) {
            router.push("/login");
        }
    }, [loading, me, router]);

    // 2) Zodra we weten dat we ingelogd zijn, fetch het profiel
    useEffect(() => {
        if (me) {
            (async () => {
                const token = localStorage.getItem("jwt_token");
                try {
                    const res = await fetch(
                        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/${id}`,
                        {
                            headers: { Authorization: `Bearer ${token}` },
                            cache: "no-store",
                        }
                    );
                    if (!res.ok) {
                        setError(
                            `Gebruiker niet gevonden (status ${res.status})`
                        );
                    } else {
                        setProfile(await res.json());
                    }
                } catch {
                    setError("Kon profiel niet laden");
                }
            })();
        }
    }, [me, id]);

    if (loading || (!me && !profile && !error)) {
        return <p>Loading...</p>;
    }
    if (error) {
        return (
            <main className="p-8 text-red-600">
                <h1 className="text-xl font-semibold mb-2">{error}</h1>
                <Link href="/ranking" className="text-blue-600 hover:underline">
                    ← Terug naar ranking
                </Link>
            </main>
        );
    }
    if (!profile) {
        return <p>Loading profiel…</p>;
    }

    return (
        <main className="max-w-3xl mx-auto p-8 space-y-6">
            <Link href="/ranking" className="text-blue-600 hover:underline">
                ← Terug naar ranking
            </Link>
            <h1 className="text-2xl font-bold">{profile.name}</h1>
            {profile.path_image_profile && (
                <img
                    src={profile.path_image_profile}
                    alt={profile.name}
                    className="w-24 h-24 rounded-full mx-auto border"
                />
            )}
            <ul className="space-y-2 text-gray-700">
                <li>
                    <strong>Punten:</strong> {profile.points}
                </li>
                <li>
                    <strong>Reviews:</strong> {profile.reviews_count}
                </li>
                <li>
                    <strong>Likes:</strong> {profile.likes_count}
                </li>
                <li>
                    <strong>Check-ins:</strong> {profile.checkins_count}
                </li>
            </ul>
        </main>
    );
}
