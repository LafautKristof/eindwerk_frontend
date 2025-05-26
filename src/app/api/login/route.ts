import { NextResponse } from "next/server";

export async function POST(request: Request) {
    // Forward login request to backend
    const backendRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/login`,
        {
            method: "POST",
            credentials: "include", // forward cookies
            headers: request.headers, // content-type, etc.
            body: await request.text(),
        }
    );

    // Clone headers so we can pass Set-Cookie through
    const response = new NextResponse(backendRes.body, {
        status: backendRes.status,
        headers: backendRes.headers, // includes Set-Cookie
    });
    return response;
}
