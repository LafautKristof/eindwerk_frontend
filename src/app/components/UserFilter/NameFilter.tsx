//app/components/UserFilter/NameFilter.tsx
"use client";

import React from "react";

interface NameFilterProps {
    value: string;
    onChange: (val: string) => void;
}

export default function NameFilter({ value, onChange }: NameFilterProps) {
    return (
        <div>
            <label
                htmlFor="name-search"
                className="block mb-1 text-sm font-medium text-gray-600 dark:text-gray-300"
            >
                Zoek naam
            </label>
            <input
                id="name-search"
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
                placeholder="Vul naam in..."
            />
        </div>
    );
}
