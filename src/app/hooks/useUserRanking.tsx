// app/hooks/useUserRanking.ts
import { useState, useEffect } from "react";
import type { User } from "../type";

export interface PaginationMeta {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    next_page_url: string | null;
    prev_page_url: string | null;
    // evt. ook first_page_url, last_page_url, links…
}

export interface PaginatedUsers {
    data: User[];
    meta: PaginationMeta;
}

export function useUserRanking(page: number = 1) {
    const [result, setResult] = useState<PaginatedUsers | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const fetchRanking = async () => {
            setLoading(true);
            try {
                const res = await fetch(`/api/ranking?page=${page}`, {
                    credentials: "include",
                    headers: { Accept: "application/json" },
                });
                if (res.status === 401) throw new Error("Niet ingelogd");
                if (!res.ok) throw new Error("Fout bij ophalen ranking");

                const json = await res.json();

                const paginated: PaginatedUsers = {
                    data: json.data,
                    meta: {
                        current_page: json.current_page,
                        last_page: json.last_page,
                        per_page: json.per_page,
                        total: json.total,
                        next_page_url: json.next_page_url,
                        prev_page_url: json.prev_page_url,
                    },
                };
                if (isMounted) setResult(paginated);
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
    }, [page]);

    return { result, loading, error };
}
