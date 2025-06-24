//app/components/Ranking/RankingListItem.tsx
"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { User } from "@/app/type";
import { useEffect } from "react";

interface Props {
    user: User;
    position: number;
}

const RankingListItem = ({ user, position }: Props) => {
    useEffect(() => {
        const onResize = () => {
            console.log("viewport:", window.innerWidth, window.innerHeight);
        };
        window.addEventListener("resize", onResize);
        onResize();
        return () => window.removeEventListener("resize", onResize);
    }, []);
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
                delay: position * 0.1,
                type: "spring",
                stiffness: 100,
            }}
        >
            <Link href={`/profile/${user.id}`}>
                <div className="flex items-center gap-4 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                    <span className="text-lg font-bold w-6 text-right">
                        {position}.
                    </span>
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-gray-300 bg-white">
                        <Image
                            src={
                                user.path_image_profile
                                    ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${user.path_image_profile}`
                                    : "/guest_picture.png"
                            }
                            alt={user.name}
                            fill
                            sizes="40px"
                            style={{ objectFit: "cover" }}
                            className="rounded-full border border-gray-300 object-cover"
                        />
                    </div>

                    <div className="flex gap-2">
                        <span className="font-medium">{user.name}</span>
                        <span className="text-sm text-gray-500">
                            ⭐ {user.points}
                        </span>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default RankingListItem;
