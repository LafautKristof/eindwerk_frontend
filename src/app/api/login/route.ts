import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    console.log("[login] Backend URL:", backendUrl);
    if (!backendUrl) {
        console.error("[login] Missing NEXT_PUBLIC_BACKEND_URL");
        return NextResponse.json(
            { error: "Backend URL not configured" },
            { status: 500 }
        );
    }

    let backendRes: Response;
    try {
        backendRes = await fetch(`${backendUrl}/api/login`, {
            method: "POST",
            headers: request.headers,
            credentials: "include",
            body: await request.text(),
        });
    } catch (err) {
        console.error("[login] Backend fetch failed:", err);
        return NextResponse.json(
            { error: "Could not reach backend" },
            { status: 502 }
        );
    }

    // 1. Fully parse the JSON from Laravel
    let data: any;
    try {
        data = await backendRes.json();
    } catch (err) {
        console.error("[login] Failed to parse JSON from backend:", err);
        return NextResponse.json(
            { error: "Invalid JSON from backend" },
            { status: 502 }
        );
    }

    // 2. Clean up any CORS headers (optional)
    const headers = new Headers();
    headers.set("Content-Type", "application/json");

    // If your backend sets cookies (e.g. a JWT cookie), forward them:
    backendRes.headers
        .get("set-cookie")
        ?.split(",") // edge runtime might concatenate multiple cookies
        .forEach((cookie) => headers.append("Set-Cookie", cookie));

    // 3. Respond with NextResponse.json using the object
    return new NextResponse(JSON.stringify(data), {
        status: backendRes.status,
        headers,
    });
}
