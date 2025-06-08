// src/app/users/page.tsx

import React from "react";
import UsersClient from "@/app/components/UsersClient";
import UsersFilter from "@/app/components/UsersFilter";
import Link from "next/link";

export const metadata = {
    title: "Gebruikers",
    description: "Overzicht van alle gebruikers",
};

export default async function UsersPage({
    searchParams = {},
}: {
    searchParams?: Record<string, string>;
}) {
    const params = await searchParams;
    const limit = parseInt(params.limit || "10", 10);
    const page = parseInt(params.page || "0", 10);
    const filters = Object.fromEntries(
        Object.entries(params).filter(([k]) => k !== "limit" && k !== "page")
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
            {/* <div>
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationEllipsis />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationNext href="#" />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div> */}
        </main>
    );
}
