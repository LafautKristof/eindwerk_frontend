// app/api/user/checkins/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
    const token = (await cookies()).get("auth_token")?.value;
    // console.log("token in user/checkins/router", token);
    if (!token) return NextResponse.json([], { status: 401 });

    // Server‐to‐server call naar Laravel endpoint dat de checkins teruggeeft
    const apiRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/checkinsdone`,
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );

    if (!apiRes.ok) {
        return NextResponse.json([], { status: apiRes.status });
    }
    const data = await apiRes.json();
    console.log("data checkinsdone route", data);
    // verwacht array van objects met location_id, dus we mappen:
    const locations: number[] = data.map((c: any) => c.location_id);
    return NextResponse.json(locations);
}
