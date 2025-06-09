// app/components/FriendList.tsx
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useUser } from "../context/UserContext";
import { acceptFriendAction } from "@/app/actions/acceptFriend";
import { declineFriendAction } from "@/app/actions/declineFriend";

interface Friend {
    id: number;
    name: string;
    path_image_profile: string | null;
}

interface FriendshipResponse {
    id: number;
    user?: Friend; // aanvrager (requester)
    friend?: Friend; // ontvanger (recipient)
    status: string;
    created_at: string;
}

interface Props {
    friendships: FriendshipResponse[];
    /**
     * Type bepaalt welke acties getoond worden:
     * - "accepted": alleen lijst van vrienden
     * - "outgoing": verzonden verzoeken (met annuleren)
     * - "incoming": ontvangen verzoeken (met accepteren/weigeren)
     */
    type?: "accepted" | "outgoing" | "incoming";
}

export default function FriendList({ friendships, type = "accepted" }: Props) {
    const { user, loading } = useUser();

    if (loading || !user) {
        return <p className="p-4 text-gray-600">Laden...</p>;
    }

    if (!friendships || friendships.length === 0) {
        return <p className="p-4 text-gray-600">Geen resultaten gevonden.</p>;
    }

    return (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
            {friendships.map((f) => {
                // bepaal de andere gebruiker
                const other = f.user?.id !== user.id ? f.user : f.friend;

                return (
                    <li
                        key={f.id}
                        className="flex flex-col items-start gap-4 border p-4 rounded-lg hover:bg-gray-100"
                    >
                        <div className="flex items-center w-full">
                            {other?.path_image_profile ? (
                                <Image
                                    src={other.path_image_profile}
                                    alt={`Avatar van ${other.name}`}
                                    width={48}
                                    height={48}
                                    className="rounded-full object-cover"
                                />
                            ) : (
                                <div className="w-12 h-12 bg-gray-200 rounded-full" />
                            )}
                            <Link href={`/profile/${other?.id}`}>
                                <span className="ml-3 text-lg font-medium hover:underline">
                                    {other?.name}
                                </span>
                            </Link>
                        </div>

                        {type === "incoming" && (
                            <div className="flex gap-2 mt-2">
                                {/* Accepteer verzoek */}
                                <form
                                    action={acceptFriendAction}
                                    className="inline"
                                >
                                    <input
                                        type="hidden"
                                        name="friendshipId"
                                        value={f.id}
                                    />
                                    <button
                                        type="submit"
                                        className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                                    >
                                        Accepteren
                                    </button>
                                </form>

                                {/* Weiger verzoek */}
                                <form
                                    action={declineFriendAction}
                                    className="inline"
                                >
                                    <input
                                        type="hidden"
                                        name="friendshipId"
                                        value={f.id}
                                    />
                                    <button
                                        type="submit"
                                        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                                    >
                                        Weigeren
                                    </button>
                                </form>
                            </div>
                        )}

                        {type === "outgoing" && (
                            <form action={declineFriendAction} className="mt-2">
                                <input
                                    type="hidden"
                                    name="friendshipId"
                                    value={f.id}
                                />
                                <button
                                    type="submit"
                                    className="px-3 py-1 bg-gray-400 text-white rounded hover:bg-gray-500"
                                >
                                    Annuleren
                                </button>
                            </form>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}
