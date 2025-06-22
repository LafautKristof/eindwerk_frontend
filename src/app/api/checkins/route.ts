//api/checkins

import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    console.log("token in checkins", token);
    if (!token)
        return NextResponse.json({ error: "Niet ingelogd" }, { status: 401 });
    const { searchParams } = new URL(request.url);
    const page = searchParams.get("page") || "1";
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/checkins?page=${page}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        }
    );
    const data = await res.json();
    return NextResponse.json(data);
}
