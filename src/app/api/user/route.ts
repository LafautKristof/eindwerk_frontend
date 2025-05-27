import { NextResponse } from "next/server";

/**
 * Next.js API route: GET /api/user
 * Forwards authenticated user fetch to Laravel backend,
 * proxies status, body, and cleans up CORS headers.
 */
export async function GET(request: Request) {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!backendUrl) {
        console.error("[user] Missing NEXT_PUBLIC_BACKEND_URL");
        return NextResponse.json(
            { error: "Backend URL not configured" },
            { status: 500 }
        );
    }

    // Forward the request to Laravel /api/user
    let backendRes: Response;
    try {
        backendRes = await fetch(`${backendUrl}/api/user`, {
            method: "GET",
            headers: request.headers,
            credentials: "include",
        });
    } catch (err) {
        console.error("[user] Backend fetch failed:", err);
        return NextResponse.json(
            { error: "Could not reach backend" },
            { status: 502 }
        );
    }

    // Sanitize headers: remove backend CORS headers
    const headers = new Headers(backendRes.headers);
    headers.delete("access-control-allow-origin");
    headers.delete("access-control-allow-credentials");
    headers.delete("vary");

    // Return proxied response preserving status & cookies
    return new NextResponse(backendRes.body, {
        status: backendRes.status,
        headers,
    });
}
