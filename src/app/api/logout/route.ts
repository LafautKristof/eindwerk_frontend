// app/api/logout/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    // 1) Haal de token uit de cookie
    const token = req.cookies.get("auth_token")?.value;
    if (token) {
        try {
            // 2) Verstuur een logout-request naar Laravel om de JWT te invalidaten
            await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/logout`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });
            // Je kunt de response hier optioneel controleren op res.ok of foutstatus
        } catch (err) {
            console.error("Fout bij Laravel logout:", err);
            // Je kunt hier eventueel teruggeven dat logout op de server niet gelukt is
        }
    }

    // 3) Bouw de redirect-response en verwijder de cookie
    const response = NextResponse.redirect(new URL("/login", req.url));
    response.cookies.set({
        name: "auth_token",
        value: "",
        path: "/",
        maxAge: 0,
    });
    return response;
}
