// src/app/api/ranking/route.ts

import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get("page") ?? "1";
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const apiRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/ranking/user?page=${page}`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        }
    );

    if (!apiRes.ok) {
        const details = await apiRes.text().catch(() => null);
        return NextResponse.json(
            { error: "Backend error", details },
            { status: apiRes.status }
        );
    }

    const data = await apiRes.json();
    return NextResponse.json(data);
}
