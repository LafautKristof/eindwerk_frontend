// app/register/error.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RegisterError({
    error,
    reset,
}: {
    error: Error;
    reset: () => void;
}) {
    const router = useRouter();

    return (
        <div className="max-w-md mx-auto mt-20 p-6 border rounded bg-red-50">
            <h2 className="text-xl font-bold text-red-700 mb-4">
                Registratie fout
            </h2>
            <p className="mb-6">{error.message}</p>
            <button
                onClick={() => {
                    reset(); // reset de boundary en show form opnieuw
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded"
            >
                Probeer opnieuw
            </button>
        </div>
    );
}
