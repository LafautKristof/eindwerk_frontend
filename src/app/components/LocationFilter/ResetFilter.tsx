//app//components/LocationFilter/ResetFilter.tsx
"use client";

import React, { useCallback } from "react";
import { Button } from "../ui/button";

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
            <Button
                onClick={handleClick}
                variant="secondary"
                className="w-full dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
            >
                Reset filters
            </Button>
        </div>
    );
};

export default React.memo(ResetFilters);
