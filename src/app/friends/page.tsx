// app/friends/page.tsx
import FriendTabs from "@/app/components/FriendTabs";
import { cookies } from "next/headers";
async function getFriendshipData() {
    const token = (await cookies()).get("auth_token")?.value;
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/friendships/friends`,
        {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-cache",
            credentials: "include",
            next: { revalidate: 0, tags: ["friendships"] },
        }
    );

    if (!res.ok) {
        throw new Error("Kon vrienden niet ophalen");
    }

    return res.json();
}

export default async function FriendsPage() {
    const { accepted, incoming, outgoing } = await getFriendshipData();
    // console.log("accepted", accepted);
    // console.log("incoming", incoming);
    // console.log("outgoing", outgoing);

    return (
        <>
            <h1 className="text-2xl font-bold">Vriendschappen</h1>
            <FriendTabs
                accepted={accepted}
                incoming={incoming}
                outgoing={outgoing}
            />
        </>
    );
}
