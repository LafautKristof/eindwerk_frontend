//app/components/Badge.tsx
import React, { ReactNode } from "react";
const Badge = ({
    icon,
    label,
    value,
}: {
    icon: ReactNode;
    label: string;
    value: number;
}) => {
    return (
        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white text-sm font-semibold rounded-full shadow">
            <span>{icon}</span>
            <span>
                {value} {label}
            </span>
        </div>
    );
};
export default Badge;
