"use client";

import React, { useCallback } from "react";

interface ResetFiltersProps {
    onClick: () => void;
}

const ResetFilters: React.FC<ResetFiltersProps> = ({ onClick }) => {
    const handleClick = useCallback(
        (e: React.MouseEvent<HTMLButtonElement>) => {
            e.preventDefault();
            onClick();
        },
        [onClick]
    );

    return (
        <div className="pt-4 col-span-full">
            <button
                onClick={handleClick}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded text-base"
            >
                Reset filters
            </button>
        </div>
    );
};

export default React.memo(ResetFilters);
