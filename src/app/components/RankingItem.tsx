// app/components/RankingItem.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import {
    FaRegComment,
    FaThumbsUp,
    FaCheck,
    FaUserFriends,
    FaHourglassHalf,
    FaUserPlus,
} from "react-icons/fa";
import type { User } from "../type";

interface RankingItemProps {
    user: User;
    rank: number;
    // isFriend: boolean;
    // requestSent: boolean;
}
import { useUser } from "../context/UserContext";
export default function RankingItem({ user, rank }: RankingItemProps) {
    //useUser();
    const { user: currentUser } = useUser();
    const bgClass =
        rank === 0
            ? "bg-yellow-100"
            : rank === 1
            ? "bg-gray-200"
            : rank === 2
            ? "bg-amber-300"
            : "";

    return (
        <Link
            href={`/profile/${user.id}`}
            className={`block cursor-pointer grid grid-cols-6 items-center gap-4 border-b py-3 px-4 rounded ${bgClass}`}
        >
            <div className="col-span-2 font-medium">{user.name}</div>
            <div className="col-span-1">
                <Image
                    src={user.path_image_profile ?? "/guest_picture.png"}
                    alt={user.name}
                    width={32}
                    height={32}
                    className="rounded-full border-2 border-gray-300"
                />
            </div>
            <div className="col-span-1 text-right">{user.points} pts</div>
            <div className="col-span-1 flex items-center justify-end space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                    <FaRegComment /> <span>{user.reviews_count}</span>
                </div>
                <div className="flex items-center space-x-1">
                    <FaThumbsUp /> <span>{user.likes_count}</span>
                </div>
                <div className="flex items-center space-x-1">
                    <FaCheck /> <span>{user.checkins_count}</span>
                </div>
            </div>

            {/* <div className="col-span-1 flex items-center justify-end px-2">
                {currentUser?.id !== user.id &&
                    (isFriend ? (
                        <FaUserFriends
                            className="text-green-600"
                            title="Jullie zijn al vrienden"
                        />
                    ) : requestSent ? (
                        <FaHourglassHalf
                            className="text-yellow-600"
                            title="Vriendschapsverzoek verstuurd"
                        />
                    ) : (
                        <FaUserPlus
                            className="text-gray-400"
                            title="Voeg toe"
                        />
                    ))}
            </div> */}
        </Link>
    );
}
