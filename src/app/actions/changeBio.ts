"use server";

import { cookies } from "next/headers";

export async function changeBio(formData: FormData) {
    console.log("changeBio called with formData:", formData);
    const bio = formData.get("bio");

    const token = (await cookies()).get("auth_token")?.value; // token van de gebruiker) // optioneel, indien vereist
    if (!bio || typeof bio !== "string") {
        throw new Error("Bio ontbreekt of is ongeldig");
    }

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/changebio`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ bio }),
        }
    );

    if (!res.ok) {
        throw new Error("Bio opslaan mislukt");
    }

    return await res.json();
}
