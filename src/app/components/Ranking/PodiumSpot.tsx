//app/components/Ranking/PodiumSpot.tsx
"use client";
import type { User } from "@/app//type";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
const PodiumSpot = ({
    user,
    position,
    height,
}: {
    user: User;
    position: number;
    height: string;
}) => (
    <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: position * 0.2, type: "spring", stiffness: 100 }}
        className="flex flex-col items-center"
    >
        <div
            className={`w-20 ${height} bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-t-lg shadow-md flex justify-center items-end relative`}
        >
            <p className="absolute top-1 left-1 text-white font-bold text-sm">
                {position}
            </p>
            <Link
                href={`/profile/${user.id}`}
                className="w-[60px] h-[60px] rounded-full border-2 border-white overflow-hidden -mb-6 bg-white"
            >
                <Image
                    src={
                        user.path_image_profile
                            ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${user.path_image_profile}`
                            : "/guest_picture.png"
                    }
                    alt={user.name}
                    width={60}
                    height={60}
                    priority
                    className="w-full h-full object-cover object-center"
                />
            </Link>
        </div>
        <div className="text-center mt-8 font-medium">{user.name}</div>
        <div className="text-sm text-gray-500">⭐ {user.points}</div>
    </motion.div>
);
export default PodiumSpot;
