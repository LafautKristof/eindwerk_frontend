// app/api/auth/route.ts
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
/**
 * GET /api/auth
 *   → “Fetch current user” (me)
 */
export async function GET(req: NextRequest) {
    // 1) Haal de JWT uit de inkomende cookie
    const token = (await cookies()).get("auth_token")?.value;
    console.log("2", token);
    console.log("test2");
    if (!token) {
        return NextResponse.json({ error: "Unauthorized1" }, { status: 401 });
    }

    try {
        // 2) Server‐naar‐server call naar Laravel /api/auth/me
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/authenticate/me`,
            {
                method: "GET",
                headers: {
                    Accept: "application/json",
                    // Laravel verwacht de JWT vaak in de Authorization header:
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (res.ok) {
            const data = await res.json();
            // 200 OK → geef de user-gegevens terug

            console.log("2 userData", data);
            return NextResponse.json(data, { status: 200 });
        } else {
            // 401 of andere niet‐ok status → geen geldige user
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }
    } catch (err) {
        console.error("[GET /api/auth] fetch failed:", err);
        return NextResponse.json(
            { error: "Server error bij ophalen user" },
            { status: 500 }
        );
    }
}

/**
 * POST /api/auth
 *   → “Login”: doorsturen naar Laravel /api/login en JWT‐cookie instellen
 */
export async function POST(req: NextRequest) {
    // 1) Parcour de inkomende FormData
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
        // 2) Bouw FormData opnieuw op om naar Laravel te sturen
        const remoteForm = new FormData();
        remoteForm.append("email", email);
        remoteForm.append("password", password);

        // 3) Verstuur credentials naar Laravel /api/login
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/login`,
            {
                method: "POST",
                body: remoteForm,
            }
        );

        if (!res.ok) {
            // Laravel gaf een foutcode terug (bv. 401). Forward de foutmelding
            const errJson = await res.json().catch(() => ({}));
            const message =
                errJson.error || errJson.message || "Inloggen mislukt";
            return NextResponse.json({ message }, { status: res.status });
        }

        // 4) Laravel retourneert { token: "…" }
        const { token } = await res.json();

        // 5) Bouw een redirect-response en zet JWT in HttpOnly-cookie
        //    Let op: gebruik dezelfde cookie-opties als voorheen
        const redirectUrl = new URL("/dashboard", req.url);
        const response = NextResponse.redirect(redirectUrl, 302);

        response.cookies.set({
            name: "auth_token",
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60 * 24 * 7, // 7 dagen
        });

        return response;
    } catch (err) {
        console.error("[POST /api/auth] login failed:", err);
        return NextResponse.json(
            { message: "Server error tijdens inloggen" },
            { status: 500 }
        );
    }
}
