//api/profile

import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
    console.log("profile");

    const token = (await cookies()).get("auth_token")?.value;
    console.log(token);
    if (!token) throw new Error("Niet ingelogd");

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/profile`,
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
