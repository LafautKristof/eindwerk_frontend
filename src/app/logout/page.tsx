// app/logout/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
    const router = useRouter();

    useEffect(() => {
        fetch("/api/logout", { method: "POST" })
            .then(() => {
                router.push("/authenticatepage");
            })
            .catch((err) => {
                console.error("Fout bij uitloggen:", err);
                router.push("/authenticatepage");
            });
    }, [router]);

    return (
        <div>
            <p>Bezig met uitloggen…</p>
        </div>
    );
}
