// app/components/UserRankingPage.tsx
"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import RankingItem from "../components/RankingItem";
import type { User } from "../type";
import { useUserRanking } from "../hooks/useUserRanking";

export default function UserRankingPage() {
    const router = useRouter();
    const { data, loading, error } = useUserRanking();

    // Redirect naar login als niet ingelogd
    useEffect(() => {
        if (error === "Niet ingelogd") {
            router.replace("/login");
        }
    }, [error, router]);

    if (loading) {
        return <div className="p-8 text-center">Laden…</div>;
    }

    if (error) {
        return (
            <div className="p-8 text-center text-red-600">Fout: {error}</div>
        );
    }

    if (data.length === 0) {
        return <div className="p-8 text-center">Geen ranking beschikbaar.</div>;
    }

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-6">Jouw Ranking</h1>
            <div className="space-y-2">
                {data.map((user: User, index: number) => (
                    <RankingItem key={user.id} user={user} rank={index} />
                ))}
            </div>
        </main>
    );
}
