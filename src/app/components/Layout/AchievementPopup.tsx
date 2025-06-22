"use client";
import { useNotifications } from "@/app/context/NotificationsProvider";
import { useState } from "react";
import Image from "next/image";
import AcceptFriendButton from "../Friendship/AcceptFriendButton";

export default function AchievementIndicator() {
    const { achievement, clear } = useNotifications();
    const [modalOpen, setModalOpen] = useState(false);

    if (!achievement) return null;
    console.log(`${achievement.icon_url}`);
    return (
        <>
            <div
                onClick={() => setModalOpen(true)}
                className="fixed top-3 right-24 z-50 cursor-pointer group"
                title={`Bekijk achievement: ${achievement.title}`}
            >
                {/* 🔵 Ring-effect */}
                <div className="absolute inset-0 rounded-full bg-blue-400 opacity-75 animate-ping w-10 h-10" />

                {/* 🖼️ Icoon zelf */}
                <div className="relative w-8 h-8 rounded-full overflow-hidden shadow-lg border-2 border-blue-500">
                    <Image
                        src={achievement.icon_url}
                        alt={achievement.title}
                        width={8}
                        height={8}
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
            {modalOpen && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-100">
                    <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-xl w-[90%] max-w-md relative">
                        {/* Close knop */}
                        <button
                            onClick={() => {
                                setModalOpen(false);
                                clear(); // achievement markeren als gezien
                            }}
                            className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 dark:hover:text-white text-xl"
                        >
                            &times;
                        </button>

                        {/* Inhoud */}
                        <div className="flex flex-col items-center text-center space-y-3">
                            {achievement.icon_url && (
                                <Image
                                    src={`${achievement.icon_url}`}
                                    alt={achievement.title}
                                    width={64}
                                    height={64}
                                    className="rounded-full"
                                />
                            )}
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                                {achievement.title}
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                {achievement.description}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
