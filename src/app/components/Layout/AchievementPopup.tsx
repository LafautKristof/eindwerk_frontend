//app/components/Layout/AchievementPopup.tsx
"use client";
import { useNotifications } from "@/app/context/NotificationsProvider";
import { useState } from "react";
import Image from "next/image";
import { getEchoToken } from "@/app/actions/getEchoToken";

export default function AchievementIndicator() {
    const { achievement, clear } = useNotifications();
    const [modalOpen, setModalOpen] = useState(false);

    if (!achievement) return null;
    const handleClose = async () => {
        const token = await getEchoToken();
        console.log("token in handleClose", token);
        await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/seen-achievement`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ id: achievement.id }),
            }
        );

        setModalOpen(false);
        clear();
    };

    return (
        <>
            <div
                onClick={() => setModalOpen(true)}
                className="fixed top-3 right-24 z-50 cursor-pointer group"
                title={`Bekijk achievement: ${achievement.title}`}
            >
                <div className="absolute inset-0 rounded-full bg-blue-400 opacity-75 animate-ping w-10 h-10" />
                <div className="relative w-8 h-8 rounded-full overflow-hidden shadow-lg border-2 border-blue-500">
                    <Image
                        src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${achievement.icon_url}`}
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
                        <button
                            onClick={handleClose}
                            className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 dark:hover:text-white text-xl"
                        >
                            &times;
                        </button>

                        <div className="flex flex-col items-center text-center space-y-3">
                            <Image
                                src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${achievement.icon_url}`}
                                alt={achievement.title}
                                width={64}
                                height={64}
                                className="rounded-full"
                            />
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
