// app/components/Dashboard/CheckinTab.tsx
"use client";
import type { Location } from "@/app/type";

import PaginationButtons from "../Dashboard/PaginationButton";
import React, { useEffect, useState, useTransition } from "react";

import LocationMap from "@/app/components/Location/MiniLocationMapWrapper";
import { getCheckins } from "@/app/actions/getCheckins";
type Props = {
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
const CheckinTab = ({ currentPage }: Props) => {
    const [checkins, setCheckins] = useState<PaginatedCheckinsResponse | null>(
        null
    );
    const [selectedLocation, setSelectedLocation] = useState<Location | null>(
        null
    );
    const [hasNextPage, setHasNextPage] = useState(false);
    const [loading, startTransition] = useTransition();
    useEffect(() => {
        startTransition(() => {
            getCheckins(currentPage).then((data) => {
                setCheckins(data);
                setHasNextPage(data.next_page_url !== null);
            });
        });
    }, [currentPage]);

    return (
        <>
            <div className="flex flex-col landscape:flex-row gap-4 mb-12">
                <div className="w-full landscape:w-1/2">
                    <h2 className="text-lg font-semibold mb-2 text-center">
                        Locaties
                    </h2>
                    <ul className="space-y-2 px-2">
                        {!checkins ? (
                            <div className="text-center text-gray-500 dark:text-gray-300 p-6">
                                Laden...
                            </div>
                        ) : checkins?.data?.length === 0 ? (
                            <div className="text-center text-gray-500 dark:text-gray-300 p-6 bg-white dark:bg-zinc-900 rounded-lg shadow border border-zinc-200 dark:border-zinc-700">
                                <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">
                                    Nog geen check-ins gevonden
                                </h3>
                                <p className="text-sm">
                                    Je hebt nog geen locaties ingecheckt. Bezoek
                                    een locatie en start met het verzamelen van
                                    punten!
                                </p>
                            </div>
                        ) : (
                            checkins?.data?.map((checkin) => (
                                <li
                                    key={checkin.id}
                                    onClick={() =>
                                        setSelectedLocation(checkin.location)
                                    }
                                    className={`cursor-pointer p-3 rounded-md shadow transition ${
                                        selectedLocation?.id ===
                                        checkin.location.id
                                            ? "bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white"
                                            : "bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
                                    }`}
                                >
                                    <div className="flex justify-between gap-3">
                                        <div className="font-medium">
                                            {checkin.location.name}
                                        </div>
                                        <div className="text-xs w-8 text-center bg-blue-500 text-white px-2 py-1 rounded-full shadow">
                                            {checkin.location.points}
                                        </div>
                                    </div>
                                </li>
                            ))
                        )}
                    </ul>
                </div>

                <div className="w-full landscape:w-1/2">
                    <h2 className="text-lg font-semibold text-center mb-2">
                        Kaart
                    </h2>
                    {selectedLocation ? (
                        <LocationMap
                            locations={
                                checkins?.data.map((c) => c.location) ?? []
                            }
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
            <div>
                <PaginationButtons
                    currentPage={currentPage}
                    lastPage={checkins?.last_page ?? 1}
                    tab="checkins"
                    sub="all"
                />
            </div>
        </>
    );
};
export default CheckinTab;
