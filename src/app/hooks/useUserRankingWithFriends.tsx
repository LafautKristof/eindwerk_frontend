// app/hooks/useUserRankingWithFriends.ts
import { useState, useEffect } from "react";
import type { User } from "../type";

interface Friendship {
    id: number;
    user_id: number;
    friend_id: number;
    status: "pending" | "accepted" | "declined";
}

interface FriendshipsResponse {
    accepted: Friendship[];
    incoming: Friendship[];
    outgoing: Friendship[];
}

export interface RankedUser {
    user: User;
    isFriend: boolean;
    requestSent: boolean;
}

export function useUserRankingWithFriends() {
    const [data, setData] = useState<RankedUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const fetchAll = async () => {
            try {
                const rankingRes = await fetch(`/api/ranking`, {
                    credentials: "include",
                    headers: { Accept: "application/json" },
                });
                if (rankingRes.status === 401) {
                    throw new Error("Niet ingelogd");
                }
                if (!rankingRes.ok) {
                    throw new Error("Fout bij ophalen ranking");
                }
                const users: User[] = await rankingRes.json();

                const friendsRes = await fetch(`/api/friendships/friends`, {
                    credentials: "include",
                    headers: { Accept: "application/json" },
                });
                let friendships: FriendshipsResponse = {
                    accepted: [],
                    incoming: [],
                    outgoing: [],
                };
                if (friendsRes.ok) {
                    friendships =
                        (await friendsRes.json()) as FriendshipsResponse;
                } else if (friendsRes.status !== 401) {
                    throw new Error("Fout bij ophalen friendships");
                }

                const acceptedIds = new Set<number>();
                for (const f of friendships.accepted) {
                    acceptedIds.add(f.user_id);
                    acceptedIds.add(f.friend_id);
                }

                const outgoingIds = new Set<number>();
                for (const f of friendships.outgoing) {
                    outgoingIds.add(f.friend_id);
                }

                const ranked: RankedUser[] = users.map((u) => ({
                    user: u,
                    isFriend: acceptedIds.has(u.id),
                    requestSent: outgoingIds.has(u.id),
                }));

                if (isMounted) setData(ranked);
            } catch (err: any) {
                if (isMounted) setError(err.message);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchAll();

        return () => {
            isMounted = false;
        };
    }, []);

    return { data, loading, error };
}
