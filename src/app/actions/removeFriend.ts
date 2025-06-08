"use server";
import { cookies } from "next/headers";

export async function removeFriend(friendId: number) {
    const token = (await cookies()).get("auth_token")?.value;
    // Je endpoint is nu waarschijnlijk (zoals je controller): /api/friendships/remove/{friendId}
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships/remove/${friendId}`,
        {
            method: "PATCH", // Of PATCH als je dat in je route gebruikt!
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );

    if (!res.ok) {
        let error = "Kon ontvrienden niet uitvoeren.";
        try {
            const data = await res.json();
            error = data?.message || error;
        } catch {}
        return { success: false, error };
    }
    return { success: true };
}
