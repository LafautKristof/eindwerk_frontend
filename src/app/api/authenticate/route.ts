// api/authenticate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(req: NextRequest) {
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) {
        return NextResponse.json({ error: "Unauthorized1" }, { status: 401 });
    }

    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/authenticate/me`,
            {
                method: "GET",
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (res.ok) {
            const data = await res.json();
            return NextResponse.json(data, { status: 200 });
        } else {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }
    } catch (err) {
        return NextResponse.json(
            { error: "Server error bij ophalen user" },
            { status: 500 }
        );
    }
}

export async function POST(req: NextRequest) {
    let formData: FormData;
    try {
        formData = await req.formData();
    } catch (e) {
        return NextResponse.json(
            { message: "Ongeldige request body" },
            { status: 400 }
        );
    }

    const email = formData.get("email");
    const password = formData.get("password");
    if (typeof email !== "string" || typeof password !== "string") {
        return NextResponse.json(
            { message: "E-mail en wachtwoord zijn verplicht" },
            { status: 400 }
        );
    }

    try {
        const remoteForm = new FormData();
        remoteForm.append("email", email);
        remoteForm.append("password", password);
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/login`,
            {
                method: "POST",
                body: remoteForm,
            }
        );

        if (!res.ok) {
            const errJson = await res.json().catch(() => ({}));
            const message =
                errJson.error || errJson.message || "Inloggen mislukt";
            return NextResponse.json({ message }, { status: res.status });
        }

        const { token } = await res.json();
        const redirectUrl = new URL("/dashboard", req.url);
        const response = NextResponse.redirect(redirectUrl, 302);

        response.cookies.set({
            name: "auth_token",
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });

        return response;
    } catch (err) {
        return NextResponse.json(
            { message: "Server error tijdens inloggen" },
            { status: 500 }
        );
    }
}
