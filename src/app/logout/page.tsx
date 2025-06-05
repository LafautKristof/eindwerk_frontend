// app/logout/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
    const router = useRouter();

    useEffect(() => {
        // 1. Roept je API-route aan om de cookie te verwijderen + JWT op backend te invalidaten
        fetch("/api/logout", { method: "POST" })
            .then(() => {
                // 2. Zodra dat gelukt is, push je door naar /login
                router.push("/login");
            })
            .catch((err) => {
                console.error("Fout bij uitloggen:", err);
                // Je kunt hier eventueel een foutmelding tonen of alsnog redirecten
                router.push("/login");
            });
    }, [router]);

    return (
        <div>
            <p>Bezig met uitloggen…</p>
        </div>
    );
}
