// src/app/components/UsersClient.tsx
import React from "react";
import { cookies } from "next/headers";
import Link from "next/link";

import type { User, Meta } from "@/app/type";
import UserItem from "@/app/components/UserItem";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
} from "@/app/components/ui/pagination";

interface UsersClientProps {
    limit?: number;
    page?: number;
    filter?: Record<string, string>;
}

export default async function UsersClient({
    limit = 10,
    page = 0,
    filter = {},
}: UsersClientProps) {
    // Verkrijg auth_token cookie en forward naar API route
    const cookieStore = cookies();
    const cookieHeader = cookieStore.toString();

    // Stel query params op
    const params = new URLSearchParams({
        limit: String(limit),
        page: String(page),
    });
    Object.entries(filter).forEach(([key, value]) => {
        params.set(key, value);
    });
    console.log("");
    // Fetch via interne API-route, met cookie-forwarding
    const res = await fetch(
        `${
            process.env.NEXT_PUBLIC_FRONTEND_URL
        }/api/users?${params.toString()}`,
        {
            headers: {
                cookie: cookieHeader,
            },
            cache: "no-store",
        }
    );
    console.log("res", res);
    if (!res.ok) {
        throw new Error("Kon gebruikers niet ophalen");
    }

    const json = await res.json();
    const users: User[] = json.data || [];
    const meta: Meta = json.meta;

    // Bepaal paginastanden
    const validPage = meta.current_page - 1;
    const prevPage = Math.max(validPage - 1, 0);
    const nextPage = Math.min(validPage + 1, meta.last_page - 1);

    return (
        <main>
            <ul>
                {users.map((u) => (
                    <UserItem key={u.id} user={u} />
                ))}
            </ul>
            <div className="mt-4 flex justify-center">
                <Pagination>
                    <PaginationContent>
                        {validPage > 0 && (
                            <PaginationItem>
                                <PaginationLink
                                    href={`/users?page=${prevPage}`}
                                >
                                    Vorige
                                </PaginationLink>
                            </PaginationItem>
                        )}
                        {Array.from({ length: meta.last_page }, (_, i) => (
                            <PaginationItem
                                key={i}
                                aria-current={
                                    i === validPage ? "page" : undefined
                                }
                            >
                                <PaginationLink href={`/users?page=${i}`}>
                                    {i + 1}
                                </PaginationLink>
                            </PaginationItem>
                        ))}
                        {validPage < meta.last_page - 1 && (
                            <PaginationItem>
                                <PaginationLink
                                    href={`/users?page=${nextPage}`}
                                >
                                    Volgende
                                </PaginationLink>
                            </PaginationItem>
                        )}
                    </PaginationContent>
                </Pagination>
            </div>
        </main>
    );
}
