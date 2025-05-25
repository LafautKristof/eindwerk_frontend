// app/hooks/useUserRanking.ts
import { useState, useEffect } from "react";
import type { User } from "../type";

interface UseUserRankingResult {
    data: User[];
    loading: boolean;
    error: string | null;
}

export function useUserRanking(): UseUserRankingResult {
    const [data, setData] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("jwt_token");
        if (!token) {
            setError("Niet ingelogd");
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        async function fetchRanking() {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/ranking/user`,
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                        signal: controller.signal,
                    }
                );
                if (!res.ok) throw new Error(`Status ${res.status}`);
                const json: User[] = await res.json();
                setData(json);
            } catch (err: any) {
                if (err.name !== "AbortError") {
                    setError(err.message || "Fout bij ophalen ranking");
                }
            } finally {
                setLoading(false);
            }
        }

        fetchRanking();
        return () => controller.abort();
    }, []);

    return { data, loading, error };
}
