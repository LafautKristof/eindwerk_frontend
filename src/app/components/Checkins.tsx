// app/components/Checkins.tsx
import React from "react";
import type { Checkins } from "../type";

interface CheckinsProps {
    checkins: number;
}

const Checkins: React.FC<CheckinsProps> = ({ checkins }) => {
    return (
        <div className="mt-6">
            <h2 className="text-xl font-semibold">Check-ins</h2>
            {checkins === 0 ? (
                <p>Geen check-ins.</p>
            ) : (
                <p>
                    {checkins} {checkins === 1 ? "check-in" : "check-ins"}
                </p>
            )}
        </div>
    );
};

export default Checkins;
