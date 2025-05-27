import { Location } from "src/app/type";
import { NextResponse } from "next/server";
export async function GET() {
    const resp = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allLocations`
    );
    console.log("Fetching all locations from backend...");
    console.log("Response status:", resp.status);
    if (!resp.ok) {
        return NextResponse.error();
    }

    const allLocations: Location[] = await resp.json();

    return NextResponse.json(allLocations);
}
