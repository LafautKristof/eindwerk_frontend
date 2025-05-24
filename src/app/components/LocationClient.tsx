"use client";

import dynamic from "next/dynamic";
import { useState, useEffect, useMemo } from "react";
import LocationFilter from "@/app/components/LocationFilter";
import { getDistanceFromLatLongInKm } from "@/lib/geo";
import { useUser } from "@/app/context/UserContext";
import { useLocation } from "@/app/context/LocationContext";
import type { Location, Category, Checkins } from "@/app/type";

const LocationMap = dynamic(() => import("@/app/components/LocationMap"), {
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
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/checkin`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "jwt_token"
                        )}`,
                    },
                }
            );
            if (res.ok) {
                const data: Checkins[] = await res.json();
                console.log("data", data);
                const ids = data
                    .map((c: any) => c.location_id ?? c.location?.id)
                    .filter((id): id is number => typeof id === "number");

                setVisitedLocationIds(new Set(ids));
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

    return (
        <div className="p-8 space-y-6">
            <h1 className="text-3xl font-bold">Locaties</h1>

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

            <LocationMap locations={filteredLocations} />

            <a href="/dashboard" className="text-blue-600 hover:underline">
                ← Terug naar dashboard
            </a>
        </div>
    );
}
