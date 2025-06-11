// src/app/components/UsersList.tsx
import React from "react";
import { cookies } from "next/headers";
import Link from "next/link";

import type { User, Meta } from "../type";
import UserItem from "@/app/components/UserItem";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/app/components/ui/pagination";
interface UsersFilterProps {
    limit?: number;
    page?: number;
    filter?: Record<string, string>;
}
export default async function UsersClient({
    limit = 10,
    page = 0,
    filter = {},
}: UsersFilterProps) {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();
    const params = new URLSearchParams();
    params.set("limit", String(limit));
    params.set("page", String(page));
    Object.entries(filter).forEach(([key, value]) => {
        params.set(key, value);
    });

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

    console.log(res);
    if (!res.ok) {
        // you might render an error state instead
        throw new Error("Kon gebruikers niet ophalen");
    }

    const json = await res.json();

    const users: User[] = json.data || [];

    const meta: Meta = json.meta;
    console.log("meta", meta);
    const validPage = meta.current_page - 1; // API-return current_page is 1-based
    const prevPage = Math.max(validPage - 1, 0);
    const nextPage = Math.min(validPage + 1, meta.last_page - 1);
    return (
        <main>
            <ul>
                {users.map((u) => (
                    <UserItem key={u.id} user={u} />
                ))}
            </ul>
            <div>
                <Pagination>
                    <PaginationContent>
                        {/* Vorige pagina */}
                        {validPage > 0 && (
                            <PaginationItem>
                                <PaginationLink
                                    href={`/users?page=${prevPage}`}
                                >
                                    Vorige
                                </PaginationLink>
                            </PaginationItem>
                        )}
                        {/* Pagina nummers */}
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

                        {/* Volgende pagina */}
                        {/* Volgende pagina */}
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
