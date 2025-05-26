import { Location } from "src/app/type";
import { NextResponse } from "next/server";
export async function GET() {
    const resp = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allLocations`
    );
    const data: Response[] = await resp.json();
    const allLocations: Location[] = await Promise.all(
        data.map((response) => response.json())
    );

    return NextResponse.json(allLocations);
}
