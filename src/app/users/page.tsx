// app/users/page.tsx
"use client";
import React from "react";
import UsersClient from "@/app/components/UsersClient";
import UsersFilter from "@/app/components/UsersFilter";
import Link from "next/link";

interface Props {
    searchParams: {
        page?: string;
        limit?: string;
        [key: string]: string | undefined;
    };
}
export default async function UsersPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string; limit?: string }>;
}) {
    const limit = parseInt((await searchParams).limit || "10", 10);
    const page = parseInt((await searchParams).page || "0", 10);
    const filters = Object.fromEntries(
        Object.entries(searchParams).filter(
            ([k]) => k !== "limit" && k !== "page"
        )
    );

    return (
        <main className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-4">Gebruikers</h1>
                <Link
                    href="/"
                    className="text-blue-600 hover:underline mb-6 inline-block"
                >
                    ← Terug naar home
                </Link>
                <UsersFilter initialFilters={filters} />
                <UsersClient
                    limit={limit}
                    page={page}
                    filter={filters as Record<string, string>}
                />
            </div>
        </main>
    );
}
