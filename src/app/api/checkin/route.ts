// app/checking/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    for (let [key, value] of formData.entries()) {
        console.log(key, value);
    }
    const apiRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/checkin`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formData,
        }
    );

    if (apiRes.ok) {
        return NextResponse.redirect(new URL("/locations", req.url), 303);
    }

    const payload = await apiRes.json().catch(() => null);
    return NextResponse.json(payload, { status: apiRes.status });
}
