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
    // (optioneel kun je ook sortBy nog lezen)
    // console.log("limit", limit);
    // console.log("page", page);
    // console.log("name", name);
    // console.log("rol", rol);
    // console.log("sortOrder", sortOrder);
    // 2. Bouw nieuwe URLSearchParams voor backend-call
    const params = new URLSearchParams({
        limit,
        page,
        // laat sortBy op backend default (id) of voeg toe als je dat ondersteunt
        sortOrder,
    });

    if (name) params.set("name", name);
    if (rol) params.set("rol", rol);

    // 3. Lees JWT uit cookie
    const token = request.cookies.get("auth_token")?.value;
    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 4. Proxy-fetch naar Laravel
    const apiRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users?${params.toString()}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        }
    );

    // 5. Error handling
    if (!apiRes.ok) {
        const text = await apiRes.text().catch(() => "");
        return NextResponse.json(
            { error: "Backend error", details: text },
            { status: apiRes.status }
        );
    }

    // 6. Return JSON-response
    const data = await apiRes.json();
    return NextResponse.json(data);
}
