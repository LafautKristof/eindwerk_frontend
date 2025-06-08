import { useState, useEffect, useCallback } from "react";

interface UseUserCheckinsResult {
    checkedLocations: number[];
    isLoading: boolean;
    isError: boolean;
    refetch: () => Promise<void>;
}

export function useUserCheckins(): UseUserCheckinsResult {
    const [checkedLocations, setCheckedLocations] = useState<number[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    const load = useCallback(async () => {
        setIsLoading(true);
        setIsError(false);
        try {
            const res = await fetch("/api/checkinsdone", {
                credentials: "include",
            });
            if (res.ok) {
                const data: number[] = await res.json();
                setCheckedLocations(data);
            } else {
                setIsError(true);
            }
        } catch (e) {
            console.error("Failed to load user checkins", e);
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Fetch on mount and allow refetch
    useEffect(() => {
        load();
    }, [load]);

    return { checkedLocations, isLoading, isError, refetch: load };
}
