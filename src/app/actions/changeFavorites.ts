// app/actions/changeFavorites.ts
"use server";

import { cookies } from "next/headers";

export async function changeFavorites(
    prevState: { success: boolean; updated: number[] },
    formData: FormData
) {
    const token = (await cookies()).get("auth_token")?.value;
    const selectedIds = formData.getAll("favorites[]").map(Number);
    if (!token) {
        return { success: false, updated: [] };
    }
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/changefavorite`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                favorites: selectedIds.map(String),
            }),
        }
    );
    if (!res.ok) {
        throw new Error("Opslaan van favorieten is mislukt.");
    }
    return { success: true, updated: selectedIds };
}
