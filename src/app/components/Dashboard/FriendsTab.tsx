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
type Props = {
    accepted: FriendListWithMeta;
    incoming: FriendListWithMeta;
    outgoing: FriendListWithMeta;
    activeSubTab: "accepted" | "incoming" | "outgoing";
    page: string;
};

const FriendsTab = ({
    accepted,
    incoming,
    outgoing,
    activeSubTab,
    page,
}: Props) => {
    const friends = { accepted, incoming, outgoing };
    const tabs = [
        { key: "accepted", label: "Vrienden", count: accepted.meta.total },
        { key: "incoming", label: "In", count: incoming.meta.total },
        { key: "outgoing", label: "Uit", count: outgoing.meta.total },
    ];

    const renderList = (
        list: Friend[],
        type: "accepted" | "incoming" | "outgoing"
    ) =>
        list.length === 0 ? (
            <p className="text-white text-center mt-4">Geen resultaten.</p>
        ) : (
            <ul className="space-y-3">
                {list.map((friend) => (
                    <li
                        key={friend.id}
                        className="relative flex items-center justify-between bg-white dark:bg-gray-800 rounded-lg shadow px-4 py-2"
                    >
                        <Link href={`profile/${friend.id}`}>
                            <div className="flex items-center gap-3">
                                <img
                                    src={
                                        friend.path_image_profile ||
                                        "/guest_picture.png"
                                    }
                                    alt={friend.name}
                                    className="w-10 h-10 rounded-full border-2 border-purple-500 object-cover"
                                />
                                <span className="font-medium text-sm text-gray-800 dark:text-gray-200">
                                    {friend.name}
                                </span>
                            </div>
                        </Link>
                        {type === "accepted" && (
                            <form action={handleRemoveFriend}>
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
                                <form action={handleAcceptRequest}>
                                    <input
                                        type="hidden"
                                        name="friendshipIdAccept"
                                        value={friend.friendship_id}
                                    />
                                    <AcceptFriendButton size="dashboard" />
                                </form>
                                <form action={handleDeclineRequest}>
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
                            <form action={handleCancelRequest}>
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
                    <a
                        key={tab.key}
                        href={`?tab=friends&sub=${tab.key}`}
                        className={`px-4 py-2 rounded-full font-medium text-sm ${
                            activeSubTab === tab.key
                                ? "bg-purple-600 text-white"
                                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                        }`}
                    >
                        {tab.label} ({tab.count})
                    </a>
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
