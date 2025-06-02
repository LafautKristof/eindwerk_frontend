// Bestand: app/api/user/[id]/route.ts

import { NextRequest, NextResponse } from "next/server";

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!backendUrl) {
        return NextResponse.json(
            { error: "Backend URL niet geconfigureerd" },
            { status: 500 }
        );
    }

    const token = request.cookies.get("auth_token")?.value;
    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let backendRes: Response;
    try {
        backendRes = await fetch(`${backendUrl}/api/user/${params.id}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        });
    } catch (err) {
        console.error("[/api/user/[id]] Backend fetch failed:", err);
        return NextResponse.json(
            { error: "Could not reach backend" },
            { status: 502 }
        );
    }

    if (!backendRes.ok) {
        const errJson = await backendRes.json().catch(() => ({}));
        return NextResponse.json(
            { error: errJson.error || "Unauthorized" },
            { status: backendRes.status }
        );
    }

    const jsonBody = await backendRes.json();
    return NextResponse.json(jsonBody, { status: 200 });
}
