"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaRegComment, FaThumbsUp, FaCheck } from "react-icons/fa";
import type { User } from "@/app/type";

export default function UserRankingPage() {
    const [data, setData] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("jwt_token");
        if (!token) {
            router.replace("/login");
            return;
        }
        (async () => {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/ranking/user`,
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                if (!res.ok) throw new Error("Fout bij ophalen ranking");
                const json: User[] = await res.json();
                setData(json);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        })();
    }, [router]);

    if (loading) return <div className="p-8">Laden…</div>;
    if (error) return <div className="p-8 text-red-600">Fout: {error}</div>;

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">Jouw Ranking</h1>
            <div className="space-y-4">
                {data.map((item, index) => {
                    let bgClass = "";
                    if (index === 0) bgClass = "bg-yellow-100";
                    else if (index === 1) bgClass = "bg-gray-200";
                    else if (index === 2) bgClass = "bg-amber-300";

                    return (
                        <div
                            key={item.id}
                            className={`grid grid-cols-6 items-center gap-4 border-b py-3 px-4 rounded ${bgClass}`}
                        >
                            <div className="col-span-2 font-medium">
                                {item.name}
                            </div>
                            <div className="col-span-1">
                                <img
                                    src={
                                        item.path_image_profile ??
                                        "/guest_picture.png"
                                    }
                                    alt={item.name}
                                    className="w-8 h-8 rounded-full border-2 border-gray-300"
                                />
                            </div>
                            <div className="col-span-1 text-right">
                                {item.points} pts
                            </div>
                            <div className="col-span-1 flex items-center justify-end space-x-2">
                                <div className="flex items-center space-x-1">
                                    <FaRegComment />
                                    <span>{item.reviews_count}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <FaThumbsUp />
                                    <span>{item.likes_count}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <FaCheck />
                                    <span>{item.checkins_count}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
