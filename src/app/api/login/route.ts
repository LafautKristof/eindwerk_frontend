// app/api/auth/login/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const form = await req.formData();
    const email = form.get("email")?.toString();
    const password = form.get("password")?.toString();

    if (!email || !password) {
        return NextResponse.json(
            { message: "E-mail en wachtwoord zijn verplicht" },
            { status: 400 }
        );
    }

    // forward naar Laravel
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/login`,
        { method: "POST", body: form, cache: "no-store" }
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
        new URL("/dashboard", req.url),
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
