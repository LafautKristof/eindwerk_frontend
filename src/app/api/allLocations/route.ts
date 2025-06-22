// app/api/allLocations/route.ts
import { NextResponse, NextRequest } from "next/server";
export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);

    const limitParam = searchParams.get("limit");
    const pageParam = searchParams.get("page");

    const limit = limitParam ? parseInt(limitParam, 10) : null;
    const page = pageParam ? parseInt(pageParam, 10) : null;

    if (limit === null || page === null) {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allLocations`
        );
        if (!res.ok) {
            return NextResponse.json(
                { error: "Kon locaties niet ophalen" },
                { status: 500 }
            );
        }
        const allLocations = await res.json();
        return NextResponse.json(allLocations);
    }

    const offset = (page - 1) * limit;

    const pagedRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allLocations?limit=${limit}&offset=${offset}`
    );
    if (!pagedRes.ok) {
        return NextResponse.json(
            { error: "Kon paged locaties niet ophalen" },
            { status: 500 }
        );
    }

    const pagedData = await pagedRes.json();

    return NextResponse.json(pagedData);
}
