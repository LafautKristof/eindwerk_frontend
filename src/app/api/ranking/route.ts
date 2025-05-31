// src/app/api/ranking/user/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
    // 1) Haal de JWT uit de cookie (indien nodig)
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2) Server-to-server fetch naar je Laravel-backend (HTTP)
    const apiRes = await fetch(
        // Vervang dit door exact jouw backend-URL:
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/ranking/user`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        }
    );

    if (!apiRes.ok) {
        // Stuur de status en (optioneel) eventuele fout-body door
        const text = await apiRes.text().catch(() => null);
        return NextResponse.json(
            { error: "Backend error", details: text },
            { status: apiRes.status }
        );
    }

    // 3) Laravel returned JSON-array van User-objecten
    const data = await apiRes.json();
    return NextResponse.json(data);
}
