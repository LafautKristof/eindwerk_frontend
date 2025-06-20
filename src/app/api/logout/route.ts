// app/api/logout/route.ts
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    console.log("✅ API /api/logout aangeroepen");
    const token = (await cookies()).get("auth_token")?.value;
    if (token) {
        try {
            await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/logout`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
        } catch (err) {
            console.error("Fout bij Laravel logout:", err);
        }
    }

    const response = NextResponse.redirect(new URL("/login", req.url));
    response.cookies.set({
        name: "auth_token",
        value: "",
        path: "/",
        maxAge: 0,
    });
    return response;
}
