// app/hooks/useUserRanking.ts
import { useState, useEffect } from "react";
import type { User } from "../type";

export function useUserRanking() {
    const [data, setData] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const fetchRanking = async () => {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/ranking/user`,
                    {
                        credentials: "include",
                        headers: { Accept: "application/json" },
                    }
                );

                if (res.status === 401) {
                    throw new Error("Niet ingelogd");
                }
                if (!res.ok) {
                    throw new Error("Fout bij ophalen ranking");
                }

                const users: User[] = await res.json();
                if (isMounted) setData(users);
            } catch (err: any) {
                if (isMounted) setError(err.message);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchRanking();

        return () => {
            isMounted = false;
        };
    }, []);

    return { data, loading, error };
}
