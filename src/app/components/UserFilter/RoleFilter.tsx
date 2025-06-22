//app/components/UserFilter/RoleFilter.tsx
"use client";

import React, { useCallback } from "react";
interface RoleProps {
    selectedRole: "all" | "admin" | "user";
    onRoleChange: (role: "all" | "admin" | "user") => void;
}

const RoleFilter: React.FC<RoleProps> = ({ selectedRole, onRoleChange }) => {
    const handleRoleChange = useCallback(
        (e: React.ChangeEvent<HTMLSelectElement>) => {
            onRoleChange(e.target.value as "all" | "admin" | "user");
        },
        [onRoleChange]
    );
    return (
        <div>
            <label
                htmlFor="roleFilter"
                className="block mb-1 text-sm font-medium text-gray-600 dark:text-gray-300"
            >
                Rol:
            </label>
            <select
                id="roleFilter"
                value={selectedRole}
                onChange={handleRoleChange}
                className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
            >
                <option value="all">-- Toon Alle --</option>
                <option value="admin">Admin</option>
                <option value="user">Gebruiker</option>
            </select>
        </div>
    );
};

export default React.memo(RoleFilter);
