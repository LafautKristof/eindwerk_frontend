"use client";
import {
    handleSendRequest,
    handleAcceptRequest,
    handleDeclineRequest,
    handleCancelRequest,
    handleRemoveFriend,
} from "@/app/actions/friendships";
import SendRequestButton from "./SendRequestButton";
import UndoRequestButton from "./UndoRequestButton";
import AcceptFriendButton from "./AcceptFriendButton";
import DeclineFriendButton from "./DeclineFriendButton";
import RemoveFriendButton from "./RemoveFriendButton";
import { useUser } from "@/app/context/UserContext";
interface FriendshipLists {
    incoming: Array<{ id: number; user: { id: number } }>;
    outgoing: Array<{ id: number; friend: { id: number } }>;
    accepted: Array<{ id: number; user: { id: number } }>;
}

interface Props {
    status: "self" | "none" | "incoming" | "outgoing" | "accepted";
    friendshipId: number | null;
    targetId: number;
}

export default function FriendshipActions({
    status,
    friendshipId,
    targetId,
}: Props) {
    if (status === "self") return null;

    return (
        <div className="flex space-x-2">
            {status === "none" && (
                <form action={handleSendRequest}>
                    <input type="hidden" name="friendId" value={targetId} />
                    <SendRequestButton />
                </form>
            )}

            {status === "outgoing" && friendshipId && (
                <form action={handleCancelRequest}>
                    <input
                        type="hidden"
                        name="friendshipIdCancel"
                        value={friendshipId.toString()}
                    />
                    <input
                        type="hidden"
                        name="targetId"
                        value={targetId.toString()}
                    />
                    <UndoRequestButton size="full" />
                </form>
            )}

            {status === "incoming" && friendshipId && (
                <>
                    <form action={handleAcceptRequest}>
                        <input
                            type="hidden"
                            name="friendshipIdAccept"
                            value={friendshipId.toString()}
                        />
                        <input
                            type="hidden"
                            name="targetId"
                            value={targetId.toString()}
                        />
                        <AcceptFriendButton size="full" />
                    </form>
                    <form action={handleDeclineRequest}>
                        <input
                            type="hidden"
                            name="friendshipIdDecline"
                            value={friendshipId.toString()}
                        />
                        <input
                            type="hidden"
                            name="targetId"
                            value={targetId.toString()}
                        />
                        <DeclineFriendButton size="full" />
                    </form>
                </>
            )}

            {status === "accepted" && friendshipId && (
                <form action={handleRemoveFriend}>
                    <input
                        type="hidden"
                        name="friendIdRemove"
                        value={friendshipId.toString()}
                    />
                    <input
                        type="hidden"
                        name="targetId"
                        value={targetId.toString()}
                    />
                    <RemoveFriendButton size="full" />
                </form>
            )}
        </div>
    );
}
