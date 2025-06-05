// app/components/LikeForm.tsx
import React from "react";
import { FaThumbsUp } from "react-icons/fa";
import { toggleLike } from "../actions/toggleLike";

interface LikeFormProps {
    locationId: number;
    likedUser: boolean;
    likesCount: number;
}

export default function LikeForm({
    locationId,
    likedUser,
    likesCount,
}: LikeFormProps) {
    return (
        <form action={toggleLike} className="flex items-center gap-2">
            <input type="hidden" name="locationId" value={locationId} />
            {/* <input
                type="hidden"
                name="userLiked"
                value={likedUser ? "true" : "false"}
            /> */}
            <button
                type="submit"
                className="flex items-center gap-1 focus:outline-none"
                aria-pressed={likedUser}
            >
                <FaThumbsUp
                    className={`w-5 h-5 transition-colors duration-150 ${
                        likedUser
                            ? "text-red-600"
                            : "text-gray-400 hover:text-gray-600"
                    }`}
                />
                <span>{likesCount}</span>
            </button>
        </form>
    );
}
