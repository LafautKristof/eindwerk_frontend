//app/components/LocationFilter/VisitedFilter.tsx
"use client";

import React, { useCallback } from "react";

interface VisitedFilterProps {
    visitedFilter: "all" | "visited" | "notVisited";
    onChange: (val: "all" | "visited" | "notVisited") => void;
}

const VisitedFilter: React.FC<VisitedFilterProps> = ({
    visitedFilter,
    onChange,
}) => {
    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLSelectElement>) => {
            onChange(e.target.value as "all" | "visited" | "notVisited");
        },
        [onChange]
    );

    return (
        <div>
            <label
                htmlFor="visitedFilter"
                className="block mb-1 text-sm font-medium text-gray-600 dark:text-gray-300"
            >
                Bezoekstatus:
            </label>
            <select
                id="visitedFilter"
                value={visitedFilter}
                onChange={handleChange}
                className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
            >
                <option value="all">-- Toon alle --</option>
                <option value="visited">Bezocht</option>
                <option value="notVisited">Niet bezocht</option>
            </select>
        </div>
    );
};

export default React.memo(VisitedFilter);
