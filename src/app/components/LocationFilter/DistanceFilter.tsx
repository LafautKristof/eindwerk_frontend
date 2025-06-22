//app/components/LocationFilter/DistanceFilter.tsx
"use client";
import React, { useCallback } from "react";

type DistanceFilterProps = {
    maxDistance: number | null;
    onChange: (val: number | null) => void;
};

const DistanceFilter: React.FC<DistanceFilterProps> = ({
    maxDistance,
    onChange,
}) => {
    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLSelectElement>) => {
            const value = e.target.value;
            onChange(value === "" ? null : Number(value));
        },
        [onChange]
    );

    return (
        <div>
            <label
                htmlFor="distanceFilter"
                className="block mb-1 text-sm font-medium text-gray-600 dark:text-gray-300"
            >
                Maximale afstand (in km):
            </label>
            <select
                id="distanceFilter"
                value={maxDistance ?? ""}
                onChange={handleChange}
                className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
            >
                <option value="">-- Geen afstandslimiet --</option>
                <option value="1">1 km</option>
                <option value="5">5 km</option>
                <option value="10">10 km</option>
                <option value="25">25 km</option>
                <option value="50">50 km</option>
            </select>
        </div>
    );
};

export default React.memo(DistanceFilter);
