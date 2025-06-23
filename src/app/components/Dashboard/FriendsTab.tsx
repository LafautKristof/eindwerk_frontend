//app/components/Dashboard/FriendsTab.tsx
"use client";

import PaginationButtons from "@/app/components/Dashboard/PaginationButton";
import {
    handleAcceptRequest,
    handleCancelRequest,
    handleDeclineRequest,
    handleRemoveFriend,
} from "@/app/actions/friendships";
import RemoveFriendButton from "../Friendship/RemoveFriendButton";
import AcceptFriendButton from "../Friendship/AcceptFriendButton";
import DeclineFriendButton from "../Friendship/DeclineFriendButton";
import UndoRequestButton from "../Friendship/UndoRequestButton";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useTransition } from "react";
import { getFriends } from "@/app/actions/getFriends";

import { useRouter, useSearchParams } from "next/navigation";

type Friend = {
    friendship_id?: number;
    id: number;
    name: string;
    path_image_profile: string;
};
type Meta = {
    current_page: number;
    last_page: number;
    total: number;
};
type FriendListWithMeta = {
    data: Friend[];
    meta: Meta;
};

type FriendsResponse = {
    accepted: FriendListWithMeta;
    incoming: FriendListWithMeta;
    outgoing: FriendListWithMeta;
};

type Props = {
    friends: FriendsResponse;
    activeSubTab: "accepted" | "incoming" | "outgoing";
    onFriendChanged: () => void;
};

const FriendsTab = ({ activeSubTab, friends, onFriendChanged }: Props) => {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleSubTabChange = (sub: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("tab", "friends");
        params.set("sub", sub);
        router.push("?" + params.toString());
    };
    const tabs = [
        {
            key: "accepted",
            label: "Vrienden",
            count: friends?.accepted.meta.total || 0,
        },
        {
            key: "incoming",
            label: "In",
            count: friends?.incoming.meta.total || 0,
        },
        {
            key: "outgoing",
            label: "Uit",
            count: friends?.outgoing.meta.total || 0,
        },
    ];

    const emptyTextContent = {
        accepted: {
            title: "Nog geen vrienden gevonden",
            description:
                "Je hebt nog geen connecties gemaakt. Ontdek andere gebruikers en stuur een vriendschapsverzoek om je netwerk te starten!",
        },
        incoming: {
            title: "Geen nieuwe verzoeken",
            description:
                "Je hebt momenteel geen openstaande vriendschapsverzoeken. Andere gebruikers kunnen jou uitnodigen om bevriend te worden.",
        },
        outgoing: {
            title: "Nog geen verzoeken verstuurd",
            description:
                "Je hebt nog niemand uitgenodigd. Vind interessante gebruikers en stuur een vriendschapsverzoek om met hen in contact te komen.",
        },
    };

    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

    if (!friends) {
        return <p className="text-center text-gray-500">Laden...</p>;
    }

    const renderList = (
        list: Friend[],
        type: "accepted" | "incoming" | "outgoing"
    ) =>
        list.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-md border border-zinc-200 dark:border-zinc-700">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                    {emptyTextContent[type].title}
                </h3>
                <p className="text-gray-500 dark:text-gray-300 mb-4 max-w-xs">
                    {emptyTextContent[type].description}
                </p>
                <Link
                    href="/users"
                    className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-semibold px-6 py-2 rounded-full shadow hover:brightness-110 transition"
                >
                    Ontdek gebruikers
                </Link>
            </div>
        ) : (
            <ul className="space-y-3">
                {list.map((friend) => (
                    <li
                        key={friend.id}
                        className="relative flex items-center justify-between bg-white dark:bg-gray-800 rounded-lg shadow px-4 py-2"
                    >
                        <Link href={`profile/${friend.id}`}>
                            <div className="flex items-center gap-3">
                                <Image
                                    src={
                                        friend.path_image_profile
                                            ? `${BASE_URL}/storage/${friend.path_image_profile}`
                                            : "/guest_picture.png"
                                    }
                                    width={40}
                                    height={40}
                                    alt={friend.name}
                                    className="w-10 h-10 rounded-full border-2 border-purple-500 object-cover"
                                />
                                <span className="font-medium text-sm text-gray-800 dark:text-gray-200">
                                    {friend.name}
                                </span>
                            </div>
                        </Link>
                        {type === "accepted" && (
                            <form
                                action={async (fd) => {
                                    await handleRemoveFriend(fd);
                                    onFriendChanged(); // update lijst
                                }}
                            >
                                <input
                                    type="hidden"
                                    name="friendIdRemove"
                                    value={friend.friendship_id}
                                />
                                <RemoveFriendButton size="dashboard" />
                            </form>
                        )}
                        {type === "incoming" && (
                            <div className="flex gap-2">
                                <form
                                    action={async (fd) => {
                                        await handleAcceptRequest(fd);
                                        onFriendChanged();
                                    }}
                                >
                                    <input
                                        type="hidden"
                                        name="friendshipIdAccept"
                                        value={friend.friendship_id}
                                    />
                                    <AcceptFriendButton size="dashboard" />
                                </form>
                                <form
                                    action={async (fd) => {
                                        await handleDeclineRequest(fd);
                                        onFriendChanged();
                                    }}
                                >
                                    <input
                                        type="hidden"
                                        name="friendshipIdDecline"
                                        value={friend.friendship_id}
                                    />
                                    <DeclineFriendButton size="dashboard" />
                                </form>
                            </div>
                        )}
                        {type === "outgoing" && (
                            <form
                                action={async (fd) => {
                                    await handleCancelRequest(fd);
                                    onFriendChanged();
                                }}
                            >
                                <input
                                    type="hidden"
                                    name="friendshipIdCancel"
                                    value={friend.friendship_id}
                                />
                                <UndoRequestButton size="dashboard" />
                            </form>
                        )}
                    </li>
                ))}
            </ul>
        );

    return (
        <div className="space-y-4 mb-32">
            <div className="flex justify-center gap-4">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => handleSubTabChange(tab.key)}
                        className={`px-4 py-2 rounded-full font-medium text-sm ${
                            activeSubTab === tab.key
                                ? "bg-purple-600 text-white"
                                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                        }`}
                    >
                        {tab.label} ({tab.count})
                    </button>
                ))}
            </div>

            <div>
                {renderList(friends[activeSubTab].data, activeSubTab)}
                <PaginationButtons
                    currentPage={friends[activeSubTab].meta.current_page}
                    lastPage={friends[activeSubTab].meta.last_page}
                    tab="friends"
                    sub={activeSubTab}
                />
            </div>
        </div>
    );
};

export default FriendsTab;
