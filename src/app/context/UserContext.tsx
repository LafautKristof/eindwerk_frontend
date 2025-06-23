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

interface ContextValue {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    loading: boolean;
    logout: () => Promise<void>;
}

const UserContext = createContext<ContextValue | undefined>(undefined);

export default function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const router = useRouter();

    useEffect(() => {
        async function fetchCurrentUser() {
            try {
                const res = await fetch("/api/authenticate", {
                    credentials: "include",
                    headers: { Accept: "application/json" },
                    next: { tags: ["current-user"], revalidate: 0 },
                });

                if (res.status === 401) {
                    // “niet ingelogd” is geen fout voor ons: we zetten user op null en zwijgen
                    setUser(null);
                } else if (!res.ok) {
                    // pas hier echte errors af
                    console.error(
                        "Authenticate gaf onverwachte status:",
                        res.status
                    );
                    setUser(null);
                } else {
                    // succesvolle 200-response, parse JSON-body
                    const payload = await res.json();
                    // als backend { user: { … } } terugstuurt:
                    setUser(payload.user ?? payload);
                }
            } catch (err) {
                console.error("Netwerkfout bij authenticate:", err);
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        fetchCurrentUser();
    }, []);
    const logout = async () => {
        try {
            const res = await fetch("/api/logout", {
                method: "POST",
                credentials: "include",
                cache: "no-store",
            });

            if (!res.ok && res.status !== 307) {
                console.error("Logout‐API gaf geen ok-status:", res.status);
            }
        } catch (err) {
            console.error("Fout bij aanroepen van /api/logout:", err);
        } finally {
            setUser(null);
            router.push("/login");
        }
    };

    return (
        <UserContext.Provider value={{ user, setUser, loading, logout }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const ctx = useContext(UserContext);
    if (!ctx) {
        throw new Error("useUser must be used inside a UserProvider");
    }
    return ctx;
}
