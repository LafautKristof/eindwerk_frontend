"use client";

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
} from "react";
import type { User } from "../type";

interface UserContextValue {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    // Haal opgeslagen token op en probeer de user te laden via backend-URL
    const fetchUser = async () => {
        setLoading(true);
        const token = localStorage.getItem("jwt_token");
        if (!token) {
            setUser(null);
            setLoading(false);
            return;
        }
        try {
            const res = await fetch("/api/user", {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                },
                cache: "no-store",
            });
            if (!res.ok) {
                localStorage.removeItem("jwt_token");
                setUser(null);
            } else {
                const data: User = await res.json();
                setUser(data);
            }
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    // Login: ontvang token en user, bewaar token en update state
    // context/UserContext.tsx (or wherever your login lives)
    const login = async (email: string, password: string): Promise<void> => {
        setLoading(true);
        try {
            const res = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({ email, password }),
                cache: "no-store",
                credentials: "include",
            });

            // If the status is not 2xx, throw an error
            if (!res.ok) {
                const errJson = await res.json().catch(() => ({}));
                throw new Error(
                    errJson.error || `Login failed (${res.status})`
                );
            }

            // Parse JSON (parsing will also throw if invalid JSON)
            const data = await res.json();

            // If data doesn’t have a token or user, treat as error
            if (!data.token || !data.user) {
                throw new Error("Malformed login response");
            }

            // Persist and update state
            localStorage.setItem("jwt_token", data.token);
            setUser(data.user);
        } finally {
            setLoading(false);
        }
    };

    // Logout: roep backend-logout aan, verwijder token en update state
    const logout = async (): Promise<void> => {
        setLoading(true);
        const token = localStorage.getItem("jwt_token");
        if (token) {
            await fetch("/api/logout", {
                method: "POST",
                headers: { Authorization: `Bearer ${token}` },
                credentials: "include",
            });
            localStorage.removeItem("jwt_token");
        }
        setUser(null);
        setLoading(false);
    };

    useEffect(() => {
        // Only run in browser
        if (typeof window !== "undefined") fetchUser();
    }, []);

    return (
        <UserContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) throw new Error("useUser must be used within a UserProvider");
    return context;
}
