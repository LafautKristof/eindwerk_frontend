//app/components/Layout/FriendPopup.tsx
"use client";

import { useNotifications } from "@/app/context/NotificationsProvider";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import AcceptFriendButton from "../Friendship/AcceptFriendButton";
import DeclineFriendButton from "../Friendship/DeclineFriendButton";
import {
    handleAcceptRequest,
    handleDeclineRequest,
} from "@/app/actions/friendships";

export default function FriendRequestPopup() {
    const { friendRequest, clearFriendRequest } = useNotifications();
    const [showModal, setShowModal] = useState(false);
    const { pending } = useFormStatus();
    if (!friendRequest) return null;

    return (
        <>
            {!showModal && (
                <span
                    onClick={() => setShowModal(true)}
                    className="fixed top-20 right-24 w-3 h-3 bg-red-500 rounded-full animate-ping z-50 cursor-pointer"
                    title="Nieuw vriendschapsverzoek"
                ></span>
            )}
            {showModal && (
                <div className="fixed top-14 right-6 z-50 bg-white dark:bg-gray-800 text-black dark:text-white shadow-lg rounded-xl p-4 w-80 transition-all duration-300 scale-100 animate-fade-in">
                    {" "}
                    <h2 className="text-lg font-bold">
                        📨 Nieuw vriendschapsverzoek
                    </h2>
                    <p className="text-md">
                        {friendRequest.from_name} wil jou toevoegen als vriend.
                    </p>
                    <button
                        onClick={() => {
                            clearFriendRequest();
                            setShowModal(false);
                        }}
                        className="mt-2 text-sm text-blue-500 hover:underline"
                    >
                        Sluiten
                    </button>
                    <form
                        action={handleAcceptRequest}
                        onSubmit={() => {
                            clearFriendRequest();
                            setShowModal(false);
                        }}
                    >
                        <input
                            type="hidden"
                            name="friendshipIdAccept"
                            value={friendRequest.id.toString()}
                        />
                        <input
                            type="hidden"
                            name="targetId"
                            value={friendRequest.from_user_id.toString()}
                        />
                        <AcceptFriendButton size="full" />
                    </form>
                    <form
                        action={handleDeclineRequest}
                        onSubmit={() => {
                            clearFriendRequest();
                            setShowModal(false);
                        }}
                    >
                        <input
                            type="hidden"
                            name="friendshipIdDecline"
                            value={friendRequest.id.toString()}
                        />
                        <input
                            type="hidden"
                            name="targetId"
                            value={friendRequest.from_user_id.toString()}
                        />
                        <DeclineFriendButton size="full" />
                    </form>
                </div>
            )}
        </>
    );
}
