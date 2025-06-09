import { NextResponse, NextRequest } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
    const token = req.cookies.get("auth_token")?.value;

    const body = await req.text();

    // Proxy naar Laravel
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/broadcasting/auth`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body,
        }
    );
    const text = await res.text();
    return new NextResponse(text, {
        status: res.status,
        headers: { "Content-Type": res.headers.get("Content-Type")! },
    });
}
