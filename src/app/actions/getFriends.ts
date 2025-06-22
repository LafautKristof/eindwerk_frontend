// app/actions/getFriends.ts
"use server";

import { cookies } from "next/headers";

export async function getFriends() {
    const token = (await cookies()).get("auth_token")?.value;

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/friends`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("Vrienden ophalen mislukt");
    }

    return await res.json();
}
