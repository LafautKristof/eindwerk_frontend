// app/api/allCategories/route.ts
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
if (!BACKEND_URL) {
    throw new Error("Je moet NEXT_PUBLIC_BACKEND_URL instellen in je .env");
}

export async function GET(req: NextRequest) {
    try {
        // Server‐naar‐server call naar Laravel /api/allCategories
        const res = await fetch(`${BACKEND_URL}/api/allCategories`, {
            method: "GET",
            headers: { Accept: "application/json" },
        });

        if (!res.ok) {
            const errorBody = await res.json().catch(() => ({}));
            return NextResponse.json(
                { error: errorBody.error || "Kon categorieën niet ophalen" },
                { status: res.status }
            );
        }

        const data = await res.json();
        return NextResponse.json(data, { status: 200 });
    } catch (err) {
        console.error("[GET /api/allCategories] Fout:", err);
        return NextResponse.json(
            { error: "Serverfout bij ophalen categorieën" },
            { status: 500 }
        );
    }
}
