"use client";

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
} from "react";

import { User } from "@/app/type";

interface UserContextValue {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // Haal user op op basis van JWT in localStorage
    const fetchUser = async () => {
        const token =
            typeof window !== "undefined"
                ? localStorage.getItem("jwt_token")
                : null;
        if (!token) {
            setLoading(false);
            return;
        }
        try {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            if (!res.ok) throw new Error("Niet ingelogd");
            const data = await res.json();
            setUser(data);
        } catch {
            setUser(null);
            localStorage.removeItem("jwt_token");
        } finally {
            setLoading(false);
        }
    };

    // Login via Laravel endpoint, sla token + user op
    const login = async (email: string, password: string) => {
        setLoading(true);
        console.log(email, password);
        console.log(process.env.NEXT_PUBLIC_BACKEND_URL);
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/login`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            }
        );
        console.log(res);
        if (!res.ok) {
            console.log(res);
            setLoading(false);
            const err = await res.json();
            throw new Error(err.message || "Login mislukt");
        }
        const { token, user: fetchedUser } = await res.json();
        console.log(fetchedUser);
        localStorage.setItem("jwt_token", token);
        setUser(fetchedUser);
        setLoading(false);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("jwt_token");
    };

    // Bij mount: probeer bestaande sessie
    useEffect(() => {
        fetchUser();
    }, []);

    return (
        <UserContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </UserContext.Provider>
    );
}

// Hook om context te gebruiken
export function useUser() {
    const ctx = useContext(UserContext);
    if (!ctx)
        throw new Error("useUser moet binnen UserProvider gebruikt worden");
    return ctx;
}
