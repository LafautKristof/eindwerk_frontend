// app/context/LocationContext.tsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Location } from "../type"; // jouw eigen locatie type

const LocationContext = createContext<{
    locations: Location[];
    loading: boolean;
}>({ locations: [], loading: true });

export const useLocationContext = () => useContext(LocationContext);

export const LocationProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [locations, setLocations] = useState<Location[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/allLocations`)
            .then((res) => res.json())
            .then(setLocations)
            .finally(() => setLoading(false));
    }, []);

    return (
        <LocationContext.Provider value={{ locations, loading }}>
            {children}
        </LocationContext.Provider>
    );
};
