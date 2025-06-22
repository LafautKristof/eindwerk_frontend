// src/app/actions/friendships.ts
"use server";
// Deze server-actions gebruiken dynamische imports voor Next.js-only modules
import { revalidatePath } from "next/cache";
export async function sendRequest(targetId: number): Promise<void> {
    // console.log("targetId", targetId);
    const { cookies } = await import("next/headers");
    import("next/headers");
    const { revalidatePath } = await import("next/cache");

    const token = (await cookies()).get("auth_token")?.value;
    if (!token) throw new Error("Niet ingelogd");

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships/request/${targetId}`,
        {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
        }
    );
    if (!res.ok) {
        const txt = await res.text();
        console.error("Friendship request failed:", txt);
        throw new Error("Verzoek kon niet worden verzonden");
    }
}

export async function acceptRequest(friendshipId: number): Promise<void> {
    "use server";
    const { cookies } = await import("next/headers");
    import("next/headers");
    const { revalidatePath } = await import("next/cache");

    const token = (await cookies()).get("auth_token")?.value;
    if (!token) throw new Error("Niet ingelogd");

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships/accept/${friendshipId}`,
        { method: "PATCH", headers: { Authorization: `Bearer ${token}` } }
    );
    if (!res.ok) {
        const txt = await res.text();
        console.error("Accept request failed:", txt);
        throw new Error("Acceptatie mislukt");
    }
}

export async function declineRequest(friendshipId: number): Promise<void> {
    "use server";
    const { cookies } = await import("next/headers");
    import("next/headers");
    const { revalidatePath } = await import("next/cache");

    const token = (await cookies()).get("auth_token")?.value;
    if (!token) throw new Error("Niet ingelogd");

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships/decline/${friendshipId}`,
        { method: "PATCH", headers: { Authorization: `Bearer ${token}` } }
    );
    if (!res.ok) {
        const txt = await res.text();
        console.error("Decline request failed:", txt);
        throw new Error("Weigering mislukt");
    }

    revalidatePath(`/profile/${friendshipId}`);
}

export async function cancelRequest(friendshipId: number): Promise<void> {
    "use server";
    const { cookies } = await import("next/headers");
    import("next/headers");
    const { revalidatePath } = await import("next/cache");

    const token = (await cookies()).get("auth_token")?.value;
    if (!token) throw new Error("Niet ingelogd");

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships/cancel/${friendshipId}`,
        { method: "PATCH", headers: { Authorization: `Bearer ${token}` } }
    );
    if (!res.ok) {
        const txt = await res.text();
        console.error("Cancel request failed:", txt);
        throw new Error("Annulering mislukt");
    }
}

export async function removeFriend(friendshipId: number): Promise<void> {
    "use server";
    const { cookies } = await import("next/headers");
    const { revalidatePath } = await import("next/cache");
    // console.log("friendshipId", friendshipId);
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) throw new Error("Niet ingelogd");

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships/remove/${friendshipId}`,
        { method: "PATCH", headers: { Authorization: `Bearer ${token}` } }
    );
    if (!res.ok) {
        const txt = await res.text();
        console.error("Remove request failed:", txt);
        throw new Error("Verwijderen mislukt");
    }
}

export async function handleSendRequest(fd: FormData): Promise<void> {
    // console.log("fd in handleSendFriend", fd);
    const targetId = fd.get("friendId") as string;
    // console.log("friendshipIdtype ", typeof targetId);
    await sendRequest(parseInt(targetId));
    revalidatePath(`/profile/${targetId}`);
    revalidatePath("/dashboard");
}

export async function handleAcceptRequest(fd: FormData): Promise<void> {
    // console.log("fd in hanleAcceptFriend", fd);
    const friendshipIdAccept = fd.get("friendshipIdAccept") as string;
    const targetId = fd.get("targetId")?.toString();
    await acceptRequest(parseInt(friendshipIdAccept));
    if (targetId) {
        revalidatePath(`/profile/${targetId}`);
    }
    revalidatePath("/dashboard");
}

export async function handleDeclineRequest(fd: FormData): Promise<void> {
    // console.log("fd in hanleDeclineFriend", fd);
    const friendshipIdDecline = fd.get("friendshipIdDecline") as string;
    const targetId = fd.get("targetId")?.toString();
    await declineRequest(parseInt(friendshipIdDecline));
    if (targetId) {
        revalidatePath(`/profile/${targetId}`);
    }
    revalidatePath("/dashboard");
}

export async function handleCancelRequest(fd: FormData): Promise<void> {
    // console.log("fd in handleCancelFriend", fd);
    const friendshipIdCancel = fd.get("friendshipIdCancel") as string;
    const targetId = fd.get("targetId")?.toString();
    await cancelRequest(parseInt(friendshipIdCancel));
    if (targetId) {
        revalidatePath(`/profile/${targetId}`);
    }
    revalidatePath("/dashboard");
}

export async function handleRemoveFriend(fd: FormData): Promise<void> {
    console.log("fd in hanleRemoveFriend", fd);
    const friendIdRemove = fd.get("friendIdRemove") as string;
    const targetId = fd.get("targetId")?.toString();
    await removeFriend(parseInt(friendIdRemove));
    if (targetId) {
        revalidatePath(`/profile/${targetId}`);
    }
    revalidatePath(`/dashboard`);
}
