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
                className="block mb-1 text-sm font-medium text-gray-700"
            >
                Zoek naam
            </label>
            <input
                id="name-search"
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full border px-3 py-2 rounded"
                placeholder="Vul naam in..."
            />
        </div>
    );
}
