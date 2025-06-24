//app/components/Profile/CheckinTab.tsx
"use client";
import React, { useState } from "react";

import type { Location } from "@/app/type";
import dynamic from "next/dynamic";
import PaginationButtons from "../Dashboard/PaginationButton";

const LocationMap = dynamic(
    () => import("@/app/components/Location/LocationMap"),
    {
        ssr: false,
    }
);
type Props = {
    checkins: PaginatedCheckinsResponse;
    currentPage: number;
};

export type Checkin = {
    id: number;
    created_at: string;
    location: Location;
};

export type PaginatedCheckinsResponse = {
    current_page: number;
    data: Checkin[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
};

const CheckinTab = ({ checkins, currentPage }: Props) => {
    const [selectedLocation, setSelectedLocation] = useState<Location | null>(
        null
    );
    console.log("🔢 Paginate:", currentPage, checkins.last_page);
    return (
        <>
            <div className="flex flex-col landscape:flex-row gap-4 mb-12">
                <div className="w-full landscape:w-1/2">
                    <h2 className="text-lg font-semibold mb-2 text-center">
                        Locaties
                    </h2>
                    <ul className="space-y-2 px-2">
                        {checkins.data.map((checkin) => (
                            <li
                                key={checkin.id}
                                onClick={() =>
                                    setSelectedLocation(checkin.location)
                                }
                                className={`cursor-pointer p-3 rounded-md shadow transition ${
                                    selectedLocation?.id === checkin.location.id
                                        ? "bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white"
                                        : "bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
                                }`}
                            >
                                {" "}
                                <div className="flex justify-between gap-3 items-start">
                                    <div className="flex-1 font-medium break-words">
                                        {checkin.location.name}
                                    </div>
                                    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-xs bg-blue-500 text-white rounded-full shadow">
                                        {checkin.location.points}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="w-full landscape:w-1/2">
                    <h2 className="text-lg font-semibold text-center mb-2">
                        Kaart
                    </h2>
                    {selectedLocation ? (
                        <LocationMap
                            locations={checkins.data.map((c) => c.location)}
                            selectedLocation={selectedLocation}
                        />
                    ) : (
                        <p className="text-gray-500 text-center">
                            Selecteer een locatie om deze op de kaart te
                            bekijken.
                        </p>
                    )}
                </div>
            </div>
            <div className="mb-32">
                <PaginationButtons
                    currentPage={currentPage}
                    lastPage={checkins.last_page}
                    tab="checkins"
                    sub="all"
                />
            </div>
        </>
    );
};
export default CheckinTab;
