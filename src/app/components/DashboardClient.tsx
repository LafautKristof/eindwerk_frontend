"use client";
import React from "react";
import type { User } from "../type";
//import router next
import { useRouter } from "next/navigation";
interface Props {
    user: User;
}

export default function DashBoardClient({ user }: Props) {
    const router = useRouter();
    console.log(user);

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">
                Welkom terug, {user.first_name}!
            </h1>

            <div className="bg-white rounded-xl shadow p-4 mb-6 flex justify-between">
                <div>
                    <p className="text-xl font-semibold">
                        🏅 {user.points} punten
                    </p>
                    <p className="text-gray-600">
                        {user.checkins_count} bezochte locaties
                    </p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={() => router.push("/locations")}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                        📍 Kaart bekijken
                    </button>
                    <button
                        onClick={() => router.push("/ranking")}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                        🏆 Ranking
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Recente activiteit (bijvoorbeeld uit user.latest_reviews) */}
                <div className="bg-white rounded-xl shadow p-4">
                    <h2 className="text-xl font-bold mb-2">
                        📌 Recente activiteit
                    </h2>
                    <ul>
                        {/* {user.name?.length ? (
                            user..map((r) => (
                                <li key={r.id} className="mb-2 text-gray-800">
                                    ✅ {r.location_name} –{" "}
                                    {r.created_at.slice(0, 10)} (+{r.rating}{" "}
                                    punten)
                                </li>
                            ))
                        ) : (
                            <li className="text-gray-500">
                                Geen recente reviews
                            </li>
                        )} */}
                    </ul>
                </div>

                {/* Aanbevolen locaties (bijvoorbeeld uit user.recommended) */}
                <div className="bg-white rounded-xl shadow p-4">
                    <h2 className="text-xl font-bold mb-2">
                        🎯 Aanbevolen locaties
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* {user.recommended?.length ? (
                            user.recommended.map((loc) => (
                                <div
                                    key={loc.id}
                                    className="border rounded-lg overflow-hidden"
                                >
                                    <img
                                        src={loc.image}
                                        alt={loc.name}
                                        className="h-32 w-full object-cover"
                                    />
                                    <div className="p-2">
                                        <p className="font-semibold">
                                            {loc.name}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {loc.city}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500">
                                Geen aanbevolen locaties
                            </p>
                        )} */}
                    </div>
                </div>
            </div>
        </div>
    );
}
