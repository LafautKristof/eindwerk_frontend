import { NextResponse } from "next/server";

export async function POST(req: Request) {
    // Bouw een redirect-response naar je login- of homepagina
    const response = NextResponse.redirect(new URL("/login", req.url));

    // Verwijder de auth_token cookie
    response.cookies.set({
        name: "auth_token",
        value: "",
        path: "/",
        maxAge: 0,
    });

    return response;
}
