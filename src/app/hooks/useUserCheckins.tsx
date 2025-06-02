import { useState, useEffect } from "react";

interface UseUserCheckinsResult {
    checkedLocations: number[];
    isLoading: boolean;
    isError: boolean;
}

export function useUserCheckins(): UseUserCheckinsResult {
    const [checkedLocations, setCheckedLocations] = useState<number[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        async function load() {
            try {
                // console.log("loading user checkins");
                const res = await fetch("/api/checkinsdone", {
                    credentials: "include",
                });
                // console.log("res", res);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data: number[] = await res.json();
                setCheckedLocations(data);
            } catch (e) {
                console.error("Failed to load user checkins", e);
                setIsError(true);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, []);

    return { checkedLocations, isLoading, isError };
}
