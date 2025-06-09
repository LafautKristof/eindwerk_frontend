"use server";
import { cookies } from "next/headers";
export async function declineFriendAction(formData: FormData) {
    const idValue = formData.get("friendshipId");
    const friendshipId = typeof idValue === "string" ? parseInt(idValue) : NaN;
    if (isNaN(friendshipId)) {
        throw new Error("Invalid friendshipId");
    }
    const token = (await cookies()).get("auth_token");
    console.log("decline token", token);
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships/decline/${friendshipId}`,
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
        throw new Error(`Failed to decline: ${res.status}`);
    }
}
