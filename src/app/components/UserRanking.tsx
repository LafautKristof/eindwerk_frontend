// app/components/UserRankingPage.tsx
"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import RankingItem from "./RankingItem";
import {
    useUserRankingWithFriends,
    RankedUser,
} from "../hooks/useUserRankingWithFriends";

export default function UserRankingPage() {
    const router = useRouter();
    const { data, loading, error } = useUserRankingWithFriends();

    // Als de hook “Niet ingelogd” geeft, redirect naar /login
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
                {data.map((item: RankedUser, index: number) => (
                    <RankingItem
                        key={item.user.id}
                        user={item.user}
                        rank={index}
                        isFriend={item.isFriend}
                        requestSent={item.requestSent}
                    />
                ))}
            </div>
        </main>
    );
}
