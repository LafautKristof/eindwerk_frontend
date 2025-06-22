//app/components/Dashboard/SuggestionsTab.tsx
"use client";

import { useEffect, useState, useTransition } from "react";
import type { Location } from "@/app/type";
import { Fa1, Fa2, Fa3, Fa4, Fa5, Fa6 } from "react-icons/fa6";
import { getSuggestions } from "@/app/actions/getSuggestions";

const iconComponents = [Fa1, Fa2, Fa3, Fa4, Fa5, Fa6];

const SuggestionsTab = () => {
    const [suggestions, setSuggestions] = useState<Location[]>([]);
    const [loading, startTransition] = useTransition();

    useEffect(() => {
        startTransition(() => {
            getSuggestions()
                .then((data) => {
                    console.log("📦 Suggesties ontvangen:", data); // <-- zie je in de browserconsole
                    setSuggestions(data);
                })
                .catch((err) => {
                    console.error("❌ Suggesties ophalen mislukt:", err);
                });
        });
    }, []);

    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

    return (
        <div className="p-4 mb-32">
            <h2 className="text-lg font-semibold mb-2 text-center">
                Aanbevolen voor jou
            </h2>

            {suggestions.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-300 text-center">
                    Geen suggesties beschikbaar.
                </p>
            ) : (
                <div className="flex gap-4 overflow-x-auto pb-2">
                    {suggestions.map((loc, index) => {
                        const Icon = iconComponents[index] || null;

                        return (
                            <a
                                key={loc.id}
                                href={`/locations/${loc.id}`}
                                className="min-w-[220px] bg-white dark:bg-gray-800 rounded-xl shadow-md p-2 relative hover:scale-[1.02] transition-transform"
                            >
                                {Icon && (
                                    <div className="absolute top-2 left-2 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white p-1 rounded-full shadow">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                )}

                                <img
                                    src={`${BASE_URL}/storage/${loc.photo}`}
                                    alt={loc.name}
                                    className="w-full h-32 object-cover rounded-md mb-2"
                                />
                                <h3 className="text-sm font-semibold text-gray-800 dark:text-white line-clamp-1">
                                    {loc.name}
                                </h3>
                                <p className="text-xs text-gray-500 dark:text-gray-300 line-clamp-1">
                                    {loc.city || "Onbekende stad"}
                                </p>
                            </a>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default SuggestionsTab;
