//app/components/LocationFilter/PointsFilter.tsx
"use client";

import React, { useCallback } from "react";
import SliderRange from "../LocationFilter/Slider";
type PointsFilterProps = {
    pointRange: { min: number; max: number };
    onChange: (range: { min: number; max: number }) => void;
};

const PointsFilter: React.FC<PointsFilterProps> = ({
    pointRange,
    onChange,
}) => {
    const minPoints = 0;
    const maxPoints = 15;

    const handleSliderChange = useCallback(
        (values: [number, number]) => {
            const [min, max] = values;
            onChange({ min, max });
        },
        [onChange]
    );

    return (
        <div>
            <label className="block mb-1 text-base font-medium text-gray-700">
                Puntenbereik:
            </label>

            <SliderRange
                value={[pointRange.min, pointRange.max]}
                onChange={handleSliderChange}
                min={minPoints}
                max={maxPoints}
                step={1}
                minDistance={2}
            />

            <p className="text-sm text-gray-500 mt-1">
                Punten: {pointRange.min} – {pointRange.max}
            </p>
        </div>
    );
};

export default React.memo(PointsFilter);
