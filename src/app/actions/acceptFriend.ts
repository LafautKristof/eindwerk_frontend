// app/actions/acceptFriends.ts
"use server";
import { cookies } from "next/headers";

/**
 * Accept a friendship request on the server
 */
export async function acceptFriendAction(formData: FormData) {
    const idValue = formData.get("friendshipId");
    const friendshipId = typeof idValue === "string" ? parseInt(idValue) : NaN;
    if (isNaN(friendshipId)) {
        throw new Error("Invalid friendshipId");
    }
    const token = (await cookies()).get("auth_token");
    console.log("accept token", token);
    console.log("Backend URL:", process.env.NEXT_PUBLIC_BACKEND_URL);
    console.log(
        "Full accept URL:",
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships/accept/${friendshipId}`
    );
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships/accept/${friendshipId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token?.value}`,
            },
            cache: "no-store",
        }
    );
    if (!res.ok) {
        throw new Error(`Failed to accept: ${res.status}`);
    }
}
