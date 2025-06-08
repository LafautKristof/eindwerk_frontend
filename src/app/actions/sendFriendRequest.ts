"use server";
import { cookies } from "next/headers";

export async function sendFriendRequest(friendId: number) {
    const token = (await cookies()).get("auth_token")?.value;

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships/request/${friendId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );

    if (!res.ok) {
        let error = "Kon verzoek niet versturen.";
        try {
            const data = await res.json();
            error = data?.message || error;
        } catch {}
        return { success: false, error };
    }

    return { success: true };
}
