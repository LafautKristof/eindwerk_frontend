import { useCallback } from "react";

import CategoryFilter from "./LocationFilter/CategoryFilter";
import VisitedFilter from "./LocationFilter/VisitedFilter";
import PointsFilter from "./LocationFilter/PointsFilter";
import DistanceFilter from "./LocationFilter/DistanceFilter";
import ResetFilters from "./LocationFilter/ResetFilter";

type Props = {
    selectedCategories: number | null;
    onCategorieChange: (id: number | null) => void;
    allCategories: { id: number; name: string; points: number }[];
    visitedFilter: "all" | "visited" | "notVisited";
    onVisitedChange: (val: "all" | "visited" | "notVisited") => void;
    pointRange: { min: number; max: number }; // ✅ zonder null
    onPointRangeChange: (range: { min: number; max: number }) => void; // ✅ zonder null
    maxDistance: number | null;
    onDistanceChange: (val: number | null) => void;
    onResetFilters: () => void;
};

const LocationFilter: React.FC<Props> = ({
    selectedCategories,
    onCategorieChange,
    allCategories,
    visitedFilter,
    onVisitedChange,
    pointRange,
    onPointRangeChange,
    maxDistance,
    onDistanceChange,
    onResetFilters,
}) => {
    const handleCategoryChange = useCallback(
        (id: number | null) => onCategorieChange(id),
        [onCategorieChange]
    );

    const handleVisitedChange = useCallback(
        (val: "all" | "visited" | "notVisited") => onVisitedChange(val),
        [onVisitedChange]
    );

    const handlePointRangeChange = useCallback(
        (range: { min: number; max: number }) => onPointRangeChange(range),
        [onPointRangeChange]
    );

    const handleDistanceChange = useCallback(
        (val: number | null) => onDistanceChange(val),
        [onDistanceChange]
    );

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
            <CategoryFilter
                categories={allCategories}
                selected={selectedCategories}
                onChange={handleCategoryChange}
            />

            <VisitedFilter
                visitedFilter={visitedFilter}
                onChange={handleVisitedChange}
            />

            <PointsFilter
                pointRange={pointRange}
                onChange={handlePointRangeChange}
            />

            <DistanceFilter
                maxDistance={maxDistance}
                onChange={handleDistanceChange}
            />

            <ResetFilters onClick={onResetFilters} />
        </div>
    );
};

export default LocationFilter;
