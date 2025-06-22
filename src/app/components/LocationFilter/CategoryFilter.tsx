//app/components/LocationFilter/CategoryFilter.tsx
"use client";
import React, { useCallback } from "react";
export interface CategorySummary {
    id: number;
    name: string;
    points: number;
}
interface CategoryFilterProps {
    categories: CategorySummary[];
    selected: number | null;
    onChange: (id: number | null) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
    categories,
    selected,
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
                htmlFor="categoryFilter"
                className="block mb-1 text-sm font-medium text-gray-600 dark:text-gray-300"
            >
                Filter op categorie:
            </label>
            <select
                id="categoryFilter"
                value={selected ?? ""}
                onChange={handleChange}
                className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
            >
                <option value="">-- Toon alle categorieën --</option>
                {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                        {cat.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default React.memo(CategoryFilter);
