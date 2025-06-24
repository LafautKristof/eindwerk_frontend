//app/components/Layout/ThemeToggler.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
export default function ThemeToggler() {
    const { setTheme, theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    return (
        <button
            id="theme-toggler"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full bg-white dark:bg-gray-800 text-black dark:text-white shadow"
        >
            {theme === "light" ? <FiSun /> : <FiMoon />}
        </button>
    );
}
