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
    console.log("lists", lists);
    // const initState = { type: "", message: "" };

    // const [sendMsg, sendReq, sendPending] = useActionState<FormData>((formData: FormData) => removeFriend(formData), initState);
    // const [acceptMsg, acceptReq, acceptPending] = useActionState(
    //     acceptFriend,
    //     initState
    // );
    // const [declineMsg, declineReq, declinePending] = useActionState(
    //     declineFriend,
    //     initState
    // );
    // const [cancelMsg, cancelReq, cancelPending] = useActionState(
    //     undoRequest,
    //     initState
    // );
    // const [removeMsg, removeReq, removePending] = useActionState(
    //     removeFriend,
    //     initState
    // );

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
