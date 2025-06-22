//app/components/UserFilter/LimitPerPageFilter.tsx
"use client";

import React from "react";

interface LimitFilterProps {
    value: number;
    onChange: (val: number) => void;
}

export default function LimitFilter({ value, onChange }: LimitFilterProps) {
    return (
        <div>
            <label
                htmlFor="limit-select"
                className="block mb-1 text-sm font-medium text-gray-600 dark:text-gray-300"
            >
                Items per pagina
            </label>
            <select
                id="limit-select"
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
            >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
            </select>
        </div>
    );
}
