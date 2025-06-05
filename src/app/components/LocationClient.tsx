"use client";

import dynamic from "next/dynamic";
import { useState, useEffect, useMemo } from "react";
import LocationFilter from "../components/LocationFilter";
import { getDistanceFromLatLongInKm } from "../lib/geo";
import { useUser } from "../context/UserContext";
import { useLocation } from "../context/UserLocationContext";
import type { Location, Category, Checkins } from "../type";
import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetClose,
} from "@/app/components/ui/sheet";
import { Button } from "./ui/button";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
const LocationMap = dynamic(() => import("../components/LocationMap"), {
    ssr: false,
});

interface Props {
    initialLocations: Location[];
    categories: Category[];
}

export default function LocationsClient({
    initialLocations,
    categories,
}: Props) {
    const { user, loading } = useUser();
    const { location: userLocation } = useLocation();
    const [sheetOpen, setSheetOpen] = useState(false);

    const [selectedCategory, setSelectedCategory] = useState<number | null>(
        null
    );
    const [visitedFilter, setVisitedFilter] = useState<
        "all" | "visited" | "notVisited"
    >("all");
    const [pointRange, setPointRange] = useState({ min: 0, max: 15 });
    const [maxDistance, setMaxDistance] = useState<number | null>(null);

    const [visitedLocationIds, setVisitedLocationIds] = useState<Set<number>>(
        new Set()
    );

    // Fetch user's visited checkins once user is loaded
    const fetchVisitedLocations = async () => {
        if (user) {
            const res = await fetch(`/api/checkinsdone`);
            if (res.ok) {
                const dataAny: any = await res.json();
                console.log("↪️ API-response raw data:", dataAny);

                let visitedIds: number[] = [];

                // 2a) Als het een array van nummers is (bijv. [11,10]), herkennen we dat zo:
                if (
                    Array.isArray(dataAny) &&
                    dataAny.length > 0 &&
                    typeof dataAny[0] === "number"
                ) {
                    visitedIds = dataAny as number[];
                    console.log(
                        "↪️ Geëxtraheerde visitedIds (nummer-array):",
                        visitedIds
                    );
                } else {
                    // 2b) Anders gaan we ervan uit dat elk element een object is met een location_id
                    const arr = dataAny as Array<{ location_id?: number }>;
                    visitedIds = arr
                        .map((c) => c.location_id ?? NaN) // pak c.location_id, of NaN als het ontbreekt
                        .filter((id): id is number => Number.isInteger(id));
                    console.log(
                        "↪️ Geëxtraheerde visitedIds (object-array):",
                        visitedIds
                    );
                }
                setVisitedLocationIds(new Set(visitedIds));
            } else {
                console.log("nok");
            }
        }
    };

    useEffect(() => {
        if (!loading && user) {
            fetchVisitedLocations();
        }
    }, [loading, user]);
    const filteredLocations = useMemo(() => {
        return initialLocations.filter((location) => {
            const matchCategory =
                selectedCategory === null ||
                location.category.id === selectedCategory;

            const isVisited = visitedLocationIds.has(location.id);
            const matchVisited =
                visitedFilter === "all" ||
                (visitedFilter === "visited" && isVisited) ||
                (visitedFilter === "notVisited" && !isVisited);
            console.log(
                `Locatie ${location.id}: isVisited=${isVisited}, matchVisited=${matchVisited}`
            );
            const points = location.category.points;
            const matchPoints =
                points >= pointRange.min && points <= pointRange.max;

            const matchDistance = (() => {
                if (
                    maxDistance === null ||
                    !userLocation ||
                    location.latitude == null ||
                    location.longitude == null
                ) {
                    return true;
                }
                const distance = getDistanceFromLatLongInKm(
                    userLocation.latitude,
                    userLocation.longitude,
                    location.latitude,
                    location.longitude
                );
                return distance <= maxDistance;
            })();

            return (
                matchCategory && matchVisited && matchPoints && matchDistance
            );
        });
    }, [
        initialLocations,
        selectedCategory,
        visitedFilter,
        pointRange,
        maxDistance,
        userLocation,
        visitedLocationIds,
    ]);

    const resetFilters = () => {
        setSelectedCategory(null);
        setVisitedFilter("all");
        setPointRange({ min: 0, max: 15 });
        setMaxDistance(null);
    };
    useEffect(() => {
        console.log("⏺️ visitedLocationIds (geüpdatet):", visitedLocationIds);
    }, [visitedLocationIds]);
    return (
        <div className=" space-y-6">
            {/* === Sheet met de filters === */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                {/* Trigger: de knop die de sheet opent */}
                <SheetTrigger asChild className="absolute right-10 top-36 z-50">
                    <Button variant="outline">Filters</Button>
                </SheetTrigger>

                <SheetContent
                    side="top"
                    className="w-full  bg-white p-4 pt-0 overflow-auto"
                >
                    <SheetHeader>
                        <div className="flex items-center justify-between">
                            <VisuallyHidden>
                                <SheetTitle>Filters</SheetTitle>
                            </VisuallyHidden>
                        </div>
                    </SheetHeader>

                    {/* De eigenlijke filter‐UI */}
                    <div className="mt-4">
                        <LocationFilter
                            selectedCategories={selectedCategory}
                            onCategorieChange={setSelectedCategory}
                            allCategories={categories}
                            visitedFilter={visitedFilter}
                            onVisitedChange={setVisitedFilter}
                            pointRange={pointRange}
                            onPointRangeChange={setPointRange}
                            maxDistance={maxDistance}
                            onDistanceChange={setMaxDistance}
                            onResetFilters={resetFilters}
                        />
                    </div>
                    <Button onClick={() => setSheetOpen(false)}>Sluiten</Button>
                </SheetContent>
            </Sheet>

            {/* 4) De kaart met de gefilterde locaties */}
            <LocationMap locations={filteredLocations} />

            <a href="/dashboard" className="text-blue-600 hover:underline">
                ← Terug naar dashboard
            </a>
        </div>
    );
}
