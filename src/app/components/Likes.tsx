// app/components/Likes.tsx
import React from "react";
import type { Likes } from "@/app/type";

interface LikesProps {
    likes: Likes[];
}

const Likes: React.FC<LikesProps> = ({ likes }) => {
    return (
        <div className="mt-6">
            <h2 className="text-xl font-semibold">Likes</h2>
            <p>
                {likes.length} {likes.length === 1 ? "like" : "likes"}
            </p>
        </div>
    );
};

export default Likes;
