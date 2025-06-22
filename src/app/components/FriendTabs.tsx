// app/components/FriendTabs.tsx
"use client";

import { useState } from "react";
import FriendList from "./FriendList";

export default function FriendTabs({ accepted, incoming, outgoing }: any) {
    const [tab, setTab] = useState<"friends" | "incoming" | "outgoing">(
        "friends"
    );

    return (
        <div className="mt-4">
            <div className="flex gap-4 mb-4">
                <button onClick={() => setTab("friends")}>Vrienden</button>
                <button onClick={() => setTab("incoming")}>Inkomend</button>
                <button onClick={() => setTab("outgoing")}>Uitgaand</button>
            </div>

            {tab === "friends" && (
                <FriendList friends={accepted} type="friends" />
            )}
            {tab === "incoming" && (
                <FriendList friends={incoming} type="incoming" />
            )}
            {tab === "outgoing" && (
                <FriendList friends={outgoing} type="outgoing" />
            )}
        </div>
    );
}
