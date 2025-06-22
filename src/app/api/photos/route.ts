// app/api/photos/route.ts
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const token = (await cookies()).get("auth_token")?.value;
    const page = req.nextUrl.searchParams.get("page") || 1;

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/photos?page=${page}`,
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
