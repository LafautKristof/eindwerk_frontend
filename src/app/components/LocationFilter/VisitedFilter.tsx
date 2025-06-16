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
                className="block mb-1 text-sm font-medium text-gray-700"
            >
                Bezoekstatus:
            </label>
            <select
                id="visitedFilter"
                value={visitedFilter}
                onChange={handleChange}
                className="w-full border px-4 py-3 rounded text-base"
            >
                <option value="all">Toon alles</option>
                <option value="visited">Bezocht</option>
                <option value="notVisited">Niet bezocht</option>
            </select>
        </div>
    );
};

export default React.memo(VisitedFilter);
