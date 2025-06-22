// app/users/page.tsx

import React from "react";
import UsersClient from "@/app/components/Users/UsersClient";
import UsersFilter from "@/app/components/Users/UsersFilter";

interface Props {
    searchParams: {
        page?: string;
        limit?: string;
        [key: string]: string | undefined;
    };
}
export default async function UsersPage(props: {
    searchParams: Promise<{ page?: string; limit?: string }>;
}) {
    const searchParams = await props.searchParams;
    const limit = parseInt((await searchParams).limit || "10", 10);
    const page = parseInt((await searchParams).page || "0", 10);
    const filters = Object.fromEntries(
        Object.entries(searchParams).filter(
            ([k]) => k !== "limit" && k !== "page"
        )
    );

    return (
        <div className="relative min-h-screen flex flex-col">
            <div className="relative min-h-screen flex flex-col">
                <h1 className="text-4xl text-center font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text drop-shadow-md mb-10">
                    Gebruikers
                </h1>
                <div className="pb-[80px]">
                    <UsersClient
                        limit={limit}
                        page={page}
                        filter={filters as Record<string, string>}
                    />
                </div>
            </div>
            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
                <UsersFilter initialFilters={filters} />{" "}
            </div>
        </div>
    );
}
