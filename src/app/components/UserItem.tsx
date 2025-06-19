import AcceptFriendButton from "@/app/components/Friendship/AcceptFriendButton";
import DeclineFriendButton from "@/app/components/Friendship/DeclineFriendButton";
import RemoveFriendButton from "@/app/components/Friendship/RemoveFriendButton";
import UndoRequestButton from "@/app/components/Friendship/UndoRequestButton";
import Link from "next/link";

import {
    handleRemoveFriend,
    handleAcceptRequest,
    handleCancelRequest,
    handleDeclineRequest,
} from "../actions/friendships";
import type { User } from "../type";
// import { removeFriend } from "../actions/removeFriend";
// import { acceptFriend } from "../actions/acceptFriend";
// import { declineFriend } from "../actions/declineFriend";
// import { undoOutgoingFriend } from "../actions/undoOutgoingFriend";
export default function UserItem({
    user,
    friendshipId,
    type,
}: {
    user: User;
    friendshipId?: number;
    type?: "incoming" | "outgoing" | "friends";
}) {
    return (
        <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition mb-4">
            <Link
                href={`/profile/${user.id}`}
                className="flex flex-col items-center"
            >
                {user.path_image_profile ? (
                    <img
                        src={user.path_image_profile}
                        alt={user.name}
                        className="w-16 h-16 rounded-full object-cover mb-2"
                    />
                ) : (
                    <div className="w-16 h-16 bg-gray-200 rounded-full mb-2" />
                )}
                <span className="font-medium">{user.name}</span>
                <span className="text-sm text-gray-500 mt-1">
                    {user.points} punten
                </span>
            </Link>

            {type === "friends" && (
                <form action={handleRemoveFriend}>
                    <input
                        type="hidden"
                        name="friendshipId"
                        value={friendshipId}
                    />
                    <RemoveFriendButton size="full" />
                </form>
            )}

            {type === "incoming" && (
                <div className="mt-4 flex justify-center gap-3">
                    <form action={handleAcceptRequest}>
                        <input
                            type="hidden"
                            name="friendshipId"
                            value={friendshipId}
                        />
                        <AcceptFriendButton size="full" />
                    </form>
                    <form action={handleDeclineRequest}>
                        <input
                            type="hidden"
                            name="friendshipId"
                            value={friendshipId}
                        />
                        <DeclineFriendButton size="full" />
                    </form>
                </div>
            )}
            {type === "outgoing" && (
                <form action={handleCancelRequest}>
                    <input
                        type="hidden"
                        name="friendshipId"
                        value={friendshipId}
                    />
                    <UndoRequestButton size="full" />
                </form>
            )}
        </div>
    );
}
