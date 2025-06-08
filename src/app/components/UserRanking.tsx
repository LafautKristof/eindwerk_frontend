// app/components/UserRankingPage.tsx
"use client";

import React, { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import RankingItem from "./RankingItem";
import { useUserRanking } from "../hooks/useUserRanking";
import type { User } from "../type";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
} from "@/app/components/ui/pagination";

export default function UserRankingPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // 1) Haal de pagina uit de URL, default naar 1
    const page = Number(searchParams.get("page") ?? 1);

    // 2) Gebruik die page om de hook aan te roepen
    const { result, loading, error } = useUserRanking(page);

    // 3) Redirect als niet ingelogd
    useEffect(() => {
        if (error === "Niet ingelogd") {
            router.replace("/login");
        }
    }, [error, router]);

    if (loading) return <div className="p-8 text-center">Laden…</div>;
    if (error)
        return (
            <div className="p-8 text-center text-red-600">Fout: {error}</div>
        );
    if (!result || result.data.length === 0)
        return <div className="p-8 text-center">Geen ranking beschikbaar.</div>;

    const { data, meta } = result;
    const { current_page, last_page, per_page } = meta;

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-6">Jouw Ranking</h1>

            {/* Lijst */}
            <div className="space-y-2">
                {data.map((user: User, idx: number) => (
                    <RankingItem
                        key={user.id}
                        user={user}
                        rank={(current_page - 1) * per_page + idx + 1}
                    />
                ))}
            </div>

            {/* Paginatie */}
            <div className="mt-6 flex justify-center">
                <Pagination>
                    <PaginationContent>
                        {/* Vorige pagina */}
                        {current_page > 1 && (
                            <PaginationItem>
                                <PaginationLink
                                    href={`?page=${current_page - 1}`}
                                >
                                    Vorige
                                </PaginationLink>
                            </PaginationItem>
                        )}

                        {/* Pagina-nummers */}
                        {Array.from({ length: last_page }, (_, i) => {
                            const pageNumber = i + 1;
                            return (
                                <PaginationItem
                                    key={pageNumber}
                                    aria-current={
                                        pageNumber === current_page
                                            ? "page"
                                            : undefined
                                    }
                                >
                                    <PaginationLink
                                        href={`?page=${pageNumber}`}
                                    >
                                        {pageNumber}
                                    </PaginationLink>
                                </PaginationItem>
                            );
                        })}

                        {/* Volgende pagina */}
                        {current_page < last_page && (
                            <PaginationItem>
                                <PaginationLink
                                    href={`?page=${current_page + 1}`}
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
