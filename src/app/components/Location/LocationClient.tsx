// app/components/Location/LocationClient.tsx
"use client";

import dynamic from "next/dynamic";
import { useState, useEffect, useMemo } from "react";
import LocationFilter from "./LocationFilter";
import { getDistanceFromLatLongInKm } from "../../lib/geo";
import { useUser } from "../../context/UserContext";
import { useLocation } from "../../context/UserLocationContext";
import type { Location, Category, Checkins } from "../../type";
import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/app/components/ui/sheet";
import { Button } from "../ui/button";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
const LocationMap = dynamic(() => import("./LocationMap"), {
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

    const fetchVisitedLocations = async () => {
        if (user) {
            const res = await fetch(`/api/checkinsdone`);
            if (res.ok) {
                const dataAny: any = await res.json();

                let visitedIds: number[] = [];

                if (
                    Array.isArray(dataAny) &&
                    dataAny.length > 0 &&
                    typeof dataAny[0] === "number"
                ) {
                    visitedIds = dataAny as number[];
                } else {
                    const arr = dataAny as Array<{ location_id?: number }>;
                    visitedIds = arr
                        .map((c) => c.location_id ?? NaN)
                        .filter((id): id is number => Number.isInteger(id));
                }
                setVisitedLocationIds(new Set(visitedIds));
            } else {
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
    useEffect(() => {}, [visitedLocationIds]);

    return (
        <div>
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger
                    asChild
                    className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-50"
                >
                    <Button
                        variant="outline"
                        className={`
                                pointer-events-auto
                                bg-gradient-to-r from-rose-500 to-rose-700
                                text-white font-semibold
                                px-6 py-3
                                rounded-full
                                shadow-2xl
                                hover:scale-105 active:scale-95
                                transition-transform duration-200
                                animate-pulse
                                              `}
                    >
                        Filters
                    </Button>
                </SheetTrigger>

                <SheetContent
                    side="bottom"
                    className="w-full max-h-[50vh] bg-white dark:bg-gray-900 p-2 pt-0 rounded-b-lg overflow-auto"
                    aria-describedby="filters-sheet-description"
                >
                    <div id="filters-sheet-description" className="sr-only">
                        Filters voor locaties: categorie, bezocht/niet bezocht,
                        puntenbereik en afstand.
                    </div>
                    <SheetHeader>
                        <VisuallyHidden>
                            <SheetTitle>Filters</SheetTitle>
                        </VisuallyHidden>
                    </SheetHeader>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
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
                    <Button
                        onClick={() => setSheetOpen(false)}
                        className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white hover:opacity-90 shadow-md"
                    >
                        Sluiten
                    </Button>
                </SheetContent>
            </Sheet>

            <LocationMap locations={filteredLocations} fullscreen />
        </div>
    );
}
