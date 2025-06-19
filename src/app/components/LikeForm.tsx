// app/components/LikeForm.tsx
import React from "react";
import { FaThumbsUp } from "react-icons/fa";
import { toggleLike } from "../actions/toggleLike";
import { ThumbsUp } from "lucide-react";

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
    // console.log("locationId", locationId);
    // console.log("likedUser", likedUser);
    // console.log("likesCount", likesCount);
    return (
        <form action={toggleLike}>
            <input type="hidden" name="locationId" value={locationId} />
            {/* <input
                type="hidden"
                name="userLiked"
                value={likedUser ? "true" : "false"}
            /> */}
            <button
                type="submit"
                className="flex flex-col items-center  focus:outline-none"
                aria-pressed={likedUser}
            >
                <ThumbsUp
                    className={`w-5 h-5 transition-colors duration-150 ${
                        likedUser
                            ? "text-red-600"
                            : "text-gray-400 hover:text-gray-600"
                    }`}
                />
                <span>{likesCount}</span>
                <span className="text-xs">Likes</span>
            </button>
        </form>
    );
}
