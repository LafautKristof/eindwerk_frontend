// app/components/BackButton.tsx
"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
    const router = useRouter();

    return (
        <button
            onClick={() => router.back()}
            className="text-blue-600 hover:underline mb-6 block"
        >
            ← vorige pagina
        </button>
    );
}
