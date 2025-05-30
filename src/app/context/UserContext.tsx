// app/context/UserProvider.tsx
"use client";

import { ReactNode, createContext, useContext, useState } from "react";

import { User } from "../type";
interface ContextValue {
    user: User;
    setUser: (u: User) => void;
    loading: boolean;
}

const UserContext = createContext<ContextValue | undefined>(undefined);

export default function UserProvider({
    initialUser,
    children,
}: {
    initialUser: User;
    children: ReactNode;
}) {
    const [user, setUser] = useState<User>(initialUser);
    const [loading, setLoading] = useState(initialUser === null);

    return (
        <UserContext.Provider value={{ user, setUser, loading }}>
            {children}
        </UserContext.Provider>
    );
}

// Custom hook om overal te gebruiken
export function useUser() {
    const ctx = useContext(UserContext);
    if (!ctx) throw new Error("useUser must be inside UserProvider");
    return ctx;
}
