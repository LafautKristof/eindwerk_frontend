// app/checking/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
    // 1) Token uit cookie
    // console.log("checkin route start");
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2) Lees de FormData die de browser stuurde
    const formData = await req.formData();
    // console.log("formData", formData);
    // 3) Server-to-server forward, mét de originele FormData
    const apiRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/checkin`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formData,
        }
    );
    // console.log("fetch naar laravel gedaan ");
    // 4) Bij succes: redirect naar /locations
    if (apiRes.ok) {
        return NextResponse.redirect(new URL("/locations", req.url), 303);
    }

    // 5) Fout teruggeven als JSON
    const payload = await apiRes.json().catch(() => null);
    return NextResponse.json(payload, { status: apiRes.status });
}
