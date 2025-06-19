"use client";

import React, { useState, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import RoleFilter from "../UserFilter/RoleFilter";
import NameFilter from "../UserFilter/NameFilter";
import LimitPerPageFilter from "../UserFilter/LimitPerPageFilter";
import SortAlphFilter from "../UserFilter/SortAlphFilter";
import { useIsMobile } from "../../hooks/useIsMobile";
import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetPortal,
} from "@/app/components/ui/sheet";
import { Button } from "@/app/components/ui/button";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
interface UsersFilterProps {
    initialFilters: Record<string, string | undefined>;
}
export default function UsersFilter({ initialFilters }: UsersFilterProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const isMobile = useIsMobile();

    const [sheetOpen, setSheetOpen] = useState(false);
    const [selectedRole, setSelectedRole] = useState<"all" | "admin" | "user">(
        (initialFilters.rol as "all" | "admin" | "user") || "all"
    );
    const [nameSearch, setNameSearch] = useState<string>(
        initialFilters.name || ""
    );
    const [selectedLimit, setSelectedLimit] = useState<number>(
        Number(initialFilters.limit) || 10
    );
    const [selectedOrder, setSelectedOrder] = useState<"asc" | "desc">(
        (initialFilters.sortOrder as "asc" | "desc") || "asc"
    );

    useEffect(() => {
        setSelectedRole(
            (searchParams.get("rol") as "all" | "admin" | "user") || "all"
        );
        setNameSearch(searchParams.get("name") || "");
        setSelectedLimit(Number(searchParams.get("limit")) || 10);
        setSelectedOrder(
            (searchParams.get("sortOrder") as "asc" | "desc") || "asc"
        );
    }, [searchParams]);

    const applyFilters = useCallback(() => {
        const params = new URLSearchParams();
        if (selectedRole !== "all") params.set("rol", selectedRole);
        if (nameSearch) params.set("name", nameSearch);
        params.set("limit", String(selectedLimit));
        params.set("sortOrder", selectedOrder);
        params.set("page", "0");
        router.push(`/users?${params.toString()}`);
        setSheetOpen(false);
    }, [router, selectedRole, nameSearch, selectedLimit, selectedOrder]);

    const resetAll = useCallback(() => {
        setSelectedRole("all");
        setNameSearch("");
        setSelectedLimit(10);
        setSelectedOrder("asc");
        router.push(`/users`);
        setSheetOpen(false);
    }, [router]);

    return (
        <>
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger asChild>
                    <Button
                        variant="outline"
                        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50
      bg-gradient-to-r from-rose-500 to-rose-700
      text-white font-semibold px-6 py-3 rounded-full shadow-2xl
      hover:scale-105 active:scale-95 transition-transform duration-200 animate-pulse"
                    >
                        Filters
                    </Button>
                </SheetTrigger>

                {/* DIT is correct */}
                <SheetPortal>
                    <SheetContent
                        side="bottom"
                        className="fixed bottom-0 left-0 z-[100] w-full max-h-[50vh] bg-white dark:bg-gray-900 p-4 pt-2 rounded-t-2xl shadow-lg overflow-auto"
                        aria-describedby="filters-sheet-description"
                    >
                        <div id="filters-sheet-description" className="sr-only">
                            Filters voor locaties: categorie, bezocht/niet
                            bezocht, puntenbereik en afstand.
                        </div>
                        <SheetHeader>
                            <VisuallyHidden>
                                <SheetTitle>Filters</SheetTitle>
                            </VisuallyHidden>
                        </SheetHeader>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                            <div className="flex flex-col space-y-4 mt-4">
                                <RoleFilter
                                    selectedRole={selectedRole}
                                    onRoleChange={setSelectedRole}
                                />
                                <NameFilter
                                    value={nameSearch}
                                    onChange={setNameSearch}
                                />
                                <LimitPerPageFilter
                                    value={selectedLimit}
                                    onChange={setSelectedLimit}
                                />
                                <SortAlphFilter
                                    value={selectedOrder}
                                    onChange={setSelectedOrder}
                                />
                            </div>
                        </div>

                        <Button
                            className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white hover:opacity-90 shadow-md"
                            onClick={applyFilters}
                        >
                            Toepassen
                        </Button>
                        <Button onClick={() => setSheetOpen(false)}>
                            Sluiten
                        </Button>
                    </SheetContent>
                </SheetPortal>
            </Sheet>
        </>
    );
}
