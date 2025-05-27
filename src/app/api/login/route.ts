import { NextResponse } from "next/server";

/**
 * Next.js API route: POST /api/login
 * Forwardt de login-request naar je Laravel-backend en proxy’t
 * status, body en eventuele Set-Cookie headers terug naar de client.
 */
export async function POST(request: Request) {
    // 1. Zorg dat je backend-URL is ingesteld
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!backendUrl) {
        console.error("[login] Missing NEXT_PUBLIC_BACKEND_URL");
        return NextResponse.json(
            { error: "Backend URL not configured" },
            { status: 500 }
        );
    }

    // 2. Forward de volledige request (headers + body) naar Laravel
    let backendRes: Response;
    try {
        backendRes = await fetch(`${backendUrl}/api/login`, {
            method: "POST",
            headers: request.headers, // content-type, accept, etc.
            credentials: "include", // forward cookies indien nodig
            body: await request.text(), // raw body (JSON string)
        });
    } catch (err) {
        console.error("[login] Backend fetch failed:", err);
        return NextResponse.json(
            { error: "Could not reach backend" },
            { status: 502 }
        );
    }

    // 3. Proxy de response terug naar de client
    //    inclusief statusCode, body én headers (Set-Cookie)
    const response = new NextResponse(backendRes.body, {
        status: backendRes.status,
        headers: backendRes.headers,
    });

    return response;
}
