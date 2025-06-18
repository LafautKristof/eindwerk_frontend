"use client";
import { useTheme } from "@/app/context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";
export default function ThemeToggler() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white dark:bg-gray-800 text-black dark:text-white shadow"
        >
            {theme === "light" ? <FiSun /> : <FiMoon />}
        </button>
    );
}
