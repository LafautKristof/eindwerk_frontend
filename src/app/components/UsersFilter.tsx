"use client";

import React, { useState, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import RoleFilter from "./UserFilter/RoleFilter";
import NameFilter from "./UserFilter/NameFilter";
import LimitPerPageFilter from "./UserFilter/LimitPerPageFilter";
import SortAlphFilter from "./UserFilter/SortAlphFilter";
import { useIsMobile } from "../hooks/useIsMobile";
import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/app/components/ui/sheet";
import { Button } from "@/app/components/ui/button";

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
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
                <Button variant="outline">Filters</Button>
            </SheetTrigger>
            <SheetContent
                side={isMobile ? "top" : "left"}
                className={isMobile ? "w-full p-4 pt-0" : "w-80 p-4 pt-0"}
            >
                <SheetHeader>
                    <SheetTitle>Filter & Sort</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col space-y-4 mt-4">
                    <RoleFilter
                        selectedRole={selectedRole}
                        onRoleChange={setSelectedRole}
                    />
                    <NameFilter value={nameSearch} onChange={setNameSearch} />
                    <LimitPerPageFilter
                        value={selectedLimit}
                        onChange={setSelectedLimit}
                    />
                    <SortAlphFilter
                        value={selectedOrder}
                        onChange={setSelectedOrder}
                    />
                </div>
                <div className="flex justify-between mt-6">
                    <Button variant="secondary" onClick={resetAll}>
                        Reset
                    </Button>
                    <Button onClick={applyFilters}>Toepassen</Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
