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
    lists: FriendshipLists;
    targetId: number;
}

export default function FriendshipActions({ lists, targetId }: Props) {
    const { user } = useUser();
    console.log("user in friendshipactions", user);
    console.log("lists", lists);
    if (!user || user.id === targetId) {
        return null;
    }
    const isIncoming = lists.incoming.some((f) => f.user.id === targetId);
    const isOutgoing = lists.outgoing.some((f) => f.friend.id === targetId);
    const isFriend = lists.accepted.some((f) => f.user.id === targetId);

    const getFid = () => {
        const inc = lists.incoming.find((f) => f.user.id === targetId);
        const out = lists.outgoing.find((f) => f.friend.id === targetId);
        return inc?.id ?? out?.id ?? null;
    };

    return (
        <div className="flex space-x-2">
            {!isIncoming && !isOutgoing && !isFriend && (
                <form action={handleSendRequest}>
                    <input type="hidden" name="friendId" value={targetId} />
                    <SendRequestButton />
                </form>
            )}

            {isOutgoing && (
                <form action={handleCancelRequest}>
                    <input
                        type="hidden"
                        name="friendshipId"
                        value={getFid()?.toString()}
                    />
                    <UndoRequestButton />
                </form>
            )}

            {isIncoming && (
                <>
                    <form action={handleAcceptRequest}>
                        <input
                            type="hidden"
                            name="friendshipId"
                            value={getFid()?.toString()}
                        />
                        <AcceptFriendButton />
                    </form>
                    <form action={handleDeclineRequest}>
                        <input
                            type="hidden"
                            name="friendshipId"
                            value={getFid()?.toString()}
                        />
                        <DeclineFriendButton />
                    </form>
                </>
            )}

            {isFriend && (
                <form action={handleRemoveFriend}>
                    <input type="hidden" name="friendshipId" value={targetId} />
                    <RemoveFriendButton />
                </form>
            )}
        </div>
    );
}
