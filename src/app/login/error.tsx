"use client";

import { useEffect } from "react";

export default function LoginError({
    error,
    reset,
}: {
    error: Error;
    reset: () => void;
}) {
    // Optioneel: focus op foutmelding bij mount
    useEffect(() => {
        const el = document.getElementById("login-error");
        el?.focus();
    }, []);

    return (
        <div
            id="login-error"
            tabIndex={-1}
            className="max-w-sm mx-auto mt-24 p-6 border rounded bg-red-50"
        >
            <h2 className="text-xl font-bold text-red-700 mb-4">
                Inloggen mislukt
            </h2>
            <p className="mb-6">{error.message}</p>
            <button
                onClick={() => reset()}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Opnieuw proberen
            </button>
        </div>
    );
}
