// app/context/LocationContext.tsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Location } from "../type"; // jouw eigen locatie type

const LocationListContext = createContext<{
    locations: Location[];
    loading: boolean;
}>({ locations: [], loading: true });

export const useLocationList = () => useContext(LocationListContext);

export const LocationListProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [locations, setLocations] = useState<Location[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await fetch("/api/allLocations");
                const data = await res.json();
                //    console.log("✅ Gevonden locaties:", data); // <-- check deze log
                setLocations(data);
            } catch (err) {
                console.error("❌ Fout bij ophalen locaties:", err);
            } finally {
                setLoading(false);
            }
        };

        load();
    }, []);

    return (
        <LocationListContext.Provider value={{ locations, loading }}>
            {children}
        </LocationListContext.Provider>
    );
};
