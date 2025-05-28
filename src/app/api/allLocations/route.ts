import { Location } from "src/app/type";
import { NextResponse } from "next/server";
export async function GET() {
    console.log("get all locations");
    const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!backendBase) {
        console.error("🎯 Missing NEXT_PUBLIC_BACKEND_URL");
        return NextResponse.json(
            { error: "Backend URL not configured" },
            { status: 500 }
        );
    }

    let resp;
    try {
        resp = await fetch(`${backendBase}/api/allLocations`, {
            cache: "no-store",
        });
    } catch (err) {
        console.error("🔌 Backend fetch failed:", err);
        return NextResponse.json(
            { error: "Could not reach backend" },
            { status: 502 }
        );
    }

    console.log("🛰️  Backend status:", resp.status);
    if (!resp.ok) {
        console.error("🛑 Backend returned non-OK status", resp.status);
        return NextResponse.json(
            { error: "Upstream service error" },
            { status: resp.status }
        );
    }

    let allLocations: Location[];
    try {
        allLocations = (await resp.json()) as Location[];
    } catch (err) {
        console.error("👾 Invalid JSON from backend:", err);
        return NextResponse.json(
            { error: "Invalid JSON from backend" },
            { status: 502 }
        );
    }

    return NextResponse.json(allLocations);
}
