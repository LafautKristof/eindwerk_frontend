// app/friends/page.tsx

import React from "react";
import FriendList from "@/app/components/FriendList";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/app/components/ui/tabs";
export default async function FriendsPage() {
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) redirect("/login");
    const data = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships`,
        {
            cache: "no-cache",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    const friendships = await data.json();
    console.log(friendships);
    return (
        <>
            <Tabs defaultValue="account" className="w-[400px]">
                <TabsList>
                    <TabsTrigger value="friends">Friends</TabsTrigger>
                    <TabsTrigger value="FriendOutgoing">
                        Friends Verzoek uit
                    </TabsTrigger>
                    <TabsTrigger value="friendIncoming">
                        Friend VerzoekIn
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="friends">
                    <FriendList
                        friendships={friendships.accepted}
                        type="accepted"
                    />
                </TabsContent>
                <TabsContent value="FriendOutgoing">
                    <FriendList
                        friendships={friendships.outgoing}
                        type="outgoing"
                    />
                </TabsContent>
                <TabsContent value="friendIncoming">
                    <FriendList
                        friendships={friendships.incoming}
                        type="incoming"
                    />
                </TabsContent>
            </Tabs>
        </>
    );
}
