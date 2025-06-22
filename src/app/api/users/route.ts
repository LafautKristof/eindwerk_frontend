// src/app/api/users/route.ts
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const { searchParams } = request.nextUrl;
    console.log("searchParams", searchParams);
    // 1. Lees query-params met defaults
    const limit = searchParams.get("limit") ?? "10";
    const page = searchParams.get("page") ?? "0";
    const name = searchParams.get("name") ?? "";
    const rol = searchParams.get("rol") ?? "";
    const sortOrder = searchParams.get("sortOrder") ?? "asc";
    const params = new URLSearchParams({
        limit,
        page,
        sortOrder,
    });

    if (name) params.set("name", name);
    if (rol) params.set("rol", rol);

    const token = request.cookies.get("auth_token")?.value;
    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const apiRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users?${params.toString()}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        }
    );

    if (!apiRes.ok) {
        const text = await apiRes.text().catch(() => "");
        return NextResponse.json(
            { error: "Backend error", details: text },
            { status: apiRes.status }
        );
    }

    const data = await apiRes.json();
    return NextResponse.json(data);
}
