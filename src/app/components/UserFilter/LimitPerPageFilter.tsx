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
                className="block mb-1 text-sm font-medium text-gray-700"
            >
                Items per pagina
            </label>
            <select
                id="limit-select"
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="w-full border px-3 py-2 rounded"
            >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
            </select>
        </div>
    );
}
