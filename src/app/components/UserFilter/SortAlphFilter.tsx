//app/components/UserFilter/SortAlphFilter.tsx
"use client";

import React from "react";

interface SortOrderFilterProps {
    value: "asc" | "desc";
    onChange: (val: "asc" | "desc") => void;
}

export default function SortOrderFilter({
    value,
    onChange,
}: SortOrderFilterProps) {
    return (
        <fieldset className="space-y-2">
            <legend className="block mb-1 text-sm font-medium text-gray-600 dark:text-gray-300">
                Sorteer volgorde
            </legend>
            <div className="flex items-center space-x-4">
                <label className="inline-flex items-center">
                    <input
                        type="radio"
                        name="sortOrder"
                        value="asc"
                        checked={value === "asc"}
                        onChange={() => onChange("asc")}
                        className="text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="ml-2 text-sm">Oplopend</span>
                </label>
                <label className="inline-flex items-center">
                    <input
                        type="radio"
                        name="sortOrder"
                        value="desc"
                        checked={value === "desc"}
                        onChange={() => onChange("desc")}
                        className="text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="ml-2 text-sm">Aflopend</span>
                </label>
            </div>
        </fieldset>
    );
}
