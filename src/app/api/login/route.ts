// app/api/auth/login/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!backendUrl) {
        console.error("[login] Missing NEXT_PUBLIC_BACKEND_URL");
        return NextResponse.json(
            { message: "E-mail en wachtwoord zijn verplicht" },
            { status: 400 }
        );
    }
    const formData = await request.formData();
    // forward naar Laravel
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/login`,
        { method: "POST", body: formData, cache: "no-store" }
    );

    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        return NextResponse.json(
            { message: err.message ?? "Inloggen mislukt" },
            { status: res.status }
        );
    }

    const { token, user } = await res.json();
    console.log("token in route-login", token);
    // Maak een redirect-response
    const redirectResponse = NextResponse.redirect(
        new URL("/dashboard", request.url),
        302
    );

    // Zet je cookies op die redirect-response
    redirectResponse.cookies.set({
        name: "auth_token",
        value: token,
        httpOnly: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
    });

    return redirectResponse;
}
