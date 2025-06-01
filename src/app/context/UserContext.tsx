// app/context/UserProvider.tsx
"use client";

import {
    ReactNode,
    createContext,
    useContext,
    useState,
    useEffect,
} from "react";

// Definieer hier het “shape” van je User‐object.
// Dit moet overeenkomen met wat je backend terugstuurt vanuit /api/auth/me
export interface User {
    id: number;
    name: string;
    points?: number;
    // … voeg hier andere velden toe die je later nodig hebt
}

interface ContextValue {
    user: User | null;
    setUser: (u: User | null) => void;
    loading: boolean;
}

const UserContext = createContext<ContextValue | undefined>(undefined);

export default function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        // Zodra de component mount, proberen we de “current user” op te halen
        async function fetchCurrentUser() {
            try {
                const res = await fetch("/api/auth/me", {
                    credentials: "include",
                    headers: {
                        Accept: "application/json",
                    },
                });

                if (res.ok) {
                    // 200 OK: haal de user‐data op
                    const data: { id: number; name: string; points?: number } =
                        await res.json();
                    setUser({
                        id: data.id,
                        name: data.name,
                        points: data.points,
                    });
                } else {
                    // 401 of 404 of andere niet‐ok status → geen ingelogde user
                    setUser(null);
                }
            } catch (err) {
                console.error("Error fetching current user:", err);
                setUser(null);
            } finally {
                // In alle gevallen: we zijn klaar met laden
                setLoading(false);
            }
        }

        fetchCurrentUser();
    }, []);

    return (
        <UserContext.Provider value={{ user, setUser, loading }}>
            {children}
        </UserContext.Provider>
    );
}

// Custom hook om overal te gebruiken
export function useUser() {
    const ctx = useContext(UserContext);
    if (!ctx) {
        throw new Error("useUser must be used inside a UserProvider");
    }
    return ctx;
}
