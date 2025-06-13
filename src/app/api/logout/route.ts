// app/api/logout/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const token = req.cookies.get("auth_token")?.value;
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

    const response = NextResponse.redirect(
        new URL("/authenticatepage", req.url)
    );
    response.cookies.set({
        name: "auth_token",
        value: "",
        path: "/",
        maxAge: 0,
    });
    return response;
}
