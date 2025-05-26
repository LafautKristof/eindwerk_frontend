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
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/json",
                    },
                    cache: "no-store",
                }
            );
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
    const login = async (email: string, password: string) => {
        setLoading(true);
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({ email, password }),
            }
        );
        if (!res.ok) {
            const err = await res.json();
            setLoading(false);
            throw new Error(err.error || "Login mislukt");
        }
        const { token, user: loggedUser } = await res.json();
        localStorage.setItem("jwt_token", token);
        setUser(loggedUser as User);
        setLoading(false);
    };

    // Logout: roep backend-logout aan, verwijder token en update state
    const logout = async () => {
        setLoading(true);
        const token = localStorage.getItem("jwt_token");
        if (token) {
            await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/logout`, {
                method: "POST",
                headers: { Authorization: `Bearer ${token}` },
            });
            localStorage.removeItem("jwt_token");
        }
        setUser(null);
        setLoading(false);
    };

    useEffect(() => {
        fetchUser();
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
