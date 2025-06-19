// app/api/friendships/friends/route.ts
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
export async function GET(request: NextRequest) {
    const token = request.headers.get("Authorization");
    // console.log("token", token);
    if (!token) {
        // console.log("niet ingelogd");
        return NextResponse.json(
            { success: false, message: "Niet ingelogd" },
            { status: 401 }
        );
    }

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    // console.log("backend", backendUrl);
    if (!backendUrl) {
        return NextResponse.json(
            { success: false, message: "BACKEND_URL niet ingesteld" },
            { status: 500 }
        );
    }

    try {
        const laravelRes = await fetch(`${backendUrl}/api/friendships`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        });

        const data = await laravelRes.json();
        // console.log("friends", data);

        return NextResponse.json(data, { status: laravelRes.status });
    } catch (err: any) {
        return NextResponse.json(
            {
                success: false,
                message: "Kan backend niet bereiken: " + err.message,
            },
            { status: 502 }
        );
    }
}
