// app/friends/page.tsx

import React from "react";
import FriendList from "@/app/components/FriendList";

export default async function FriendsPage() {
    return (
        <>
            <h1 className="text-2xl font-bold">Mijn vrienden</h1>
            <FriendList />
        </>
    );
}
