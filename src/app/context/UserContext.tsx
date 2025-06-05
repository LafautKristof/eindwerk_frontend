// app/context/UserProvider.tsx
"use client";

import {
    ReactNode,
    createContext,
    useContext,
    useState,
    useEffect,
} from "react";
import { User } from "../type";
import { useRouter } from "next/navigation";
// Definieer hier het “shape” van je User‐object.
// Dit moet overeenkomen met wat je backend terugstuurt vanuit /api/auth/me

interface ContextValue {
    user: User | null;
    setUser: (u: User | null) => void;
    loading: boolean;
    logout: () => Promise<void>;
}

const UserContext = createContext<ContextValue | undefined>(undefined);

export default function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const router = useRouter();

    useEffect(() => {
        // Zodra de component mount, proberen we de “current user” op te halen
        async function fetchCurrentUser() {
            try {
                const res = await fetch("/api/authenticate/", {
                    credentials: "include",
                    headers: {
                        Accept: "application/json",
                    },
                });

                if (res.ok) {
                    // 200 OK: haal de user‐data op
                    const data: User = await res.json();
                    setUser(data);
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
    const logout = async () => {
        try {
            // 1) POST naar je api/logout-route
            const res = await fetch("/api/logout", {
                method: "POST",
                credentials: "include",
            });

            if (!res.ok) {
                console.error("Logout‐API gaf geen ok-status:", res.status);
            }
        } catch (err) {
            console.error("Fout bij aanroepen van /api/logout:", err);
        } finally {
            // 2) Zet de user in context op null
            setUser(null);
            // 3) Optioneel: navigeer naar /login
            router.push("/login");
        }
    };

    return (
        <UserContext.Provider value={{ user, setUser, loading, logout }}>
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
