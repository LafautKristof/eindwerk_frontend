// app/components/FriendListComponent.tsx
"use client";

import React from "react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Friend {
    id: number;
    name: string;
    path_image_profile: string | null;
}

interface FriendshipResponse {
    id: number;
    user: Friend; // de aanvrager (user_id)
    friend: Friend; // de ontvanger (friend_id)
    user_id: number;
    friend_id: number;
    status: string;
    created_at: string;
    updated_at: string;
}

interface ApiResponse {
    accepted: FriendshipResponse[];
    incoming: FriendshipResponse[];
    outgoing: FriendshipResponse[];
}

type FetchState =
    | { status: "idle" }
    | { status: "loading" }
    | { status: "success"; data: ApiResponse }
    | { status: "error"; error: string };

export default function FriendList() {
    const [state, setState] = useState<FetchState>({ status: "idle" });

    useEffect(() => {
        const fetchFriends = async () => {
            setState({ status: "loading" });

            try {
                const res = await fetch("/api/friendships/friends", {
                    credentials: "include",
                    cache: "no-cache",
                });
                console.log(res);
                if (!res.ok) {
                    throw new Error(
                        `HTTP error ${res.status} – ${res.statusText}`
                    );
                }

                const data: ApiResponse = await res.json();
                setState({ status: "success", data });
            } catch (err: any) {
                console.error("Fout bij ophalen vrienden:", err);
                setState({
                    status: "error",
                    error: err.message || "Onbekende fout",
                });
            }
        };

        fetchFriends();
    }, []);

    if (state.status === "idle" || state.status === "loading") {
        return <p className="text-gray-600">Laden…</p>;
    }

    if (state.status === "error") {
        return <p className="text-red-600">Fout: {state.error}</p>;
    }

    const { accepted } = state.data;

    if (accepted.length === 0) {
        return (
            <p className="text-gray-600">
                Je hebt nog geen vrienden toegevoegd.
            </p>
        );
    }
    console.log(accepted);
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-6 p-6">
            {accepted.map((f) => (
                <li
                    key={f.id}
                    className=" space-x-4 border p-4 rounded-lg hover:bg-gray-100"
                >
                    <img
                        src={
                            f.friend.path_image_profile || "/guest_picture.png"
                        }
                        alt={f.friend.name}
                        className="w-12 h-12 rounded-full object-cover"
                    />
                    <Link href={`/profile/${f.id}`}>
                        <span className="text-lg font-medium hover:underline">
                            {f.friend.name}
                        </span>
                    </Link>
                </li>
            ))}
        </div>
    );
}
