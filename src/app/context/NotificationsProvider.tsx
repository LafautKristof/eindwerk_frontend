//app/context/NotificationsProvider.tsx
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { useUser } from "./UserContext";
import type { Channel as EchoChannel } from "laravel-echo";
import { getEchoToken } from "../actions/getEchoToken";
interface NotifyContextValue {
    count: number;
    achievement: Achievement | null;
    friendRequest: FriendRequest | null;
    clear: () => void;
    clearFriendRequest: () => void;
}
type Achievement = {
    id: number;
    title: string;
    description: string;
    icon_url: string;
    unlocked_at: string;
};
const NotifyCtx = createContext<NotifyContextValue>({
    count: 0,
    achievement: null,
    friendRequest: null,
    clear: () => {},
    clearFriendRequest: () => {},
});
export const useNotifications = () => useContext(NotifyCtx);
type FriendRequest = {
    id: number;
    from_user_id: number;
    from_name: string;
};
export function NotificationsProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user } = useUser();
    const [achievement, setAchievement] = useState<Achievement | null>(null);
    const [friendRequest, setFriendRequest] = useState<FriendRequest | null>(
        null
    );
    const [count, setCount] = useState(0);
    const clear = () => setAchievement(null);
    const clearFriendRequest = () => setFriendRequest(null);
    useEffect(() => {
        if (!user) return;

        (window as any).Pusher = Pusher;
        Pusher.logToConsole = true;

        const load = async () => {
            const token = await getEchoToken();

            console.log("✔️ JWT token:", token);
            fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/unseen-achievements`,
                {
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            )
                .then((res) => res.json())
                .then((data: Achievement[]) => {
                    if (data.length > 0) {
                        setAchievement(data[0]);
                    }
                })
                .catch((err) =>
                    console.error("Fout bij ophalen offline achievements:", err)
                );

            fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/unseen-friend-requests`,
                {
                    credentials: "include",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )
                .then((res) => res.json())
                .then((data) => {
                    if (data.length > 0) {
                        setFriendRequest(data[0]);
                    }
                });

            const echo = new Echo({
                broadcaster: "pusher",
                key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
                cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
                authorizer: (channel: EchoChannel, options: any) => ({
                    authorize: (
                        socketId: string,
                        callback: (err: any, data: any) => void
                    ) => {
                        const channelName = (
                            channel as unknown as { name: string }
                        ).name;
                        fetch("/api/broadcasting/auth", {
                            method: "POST",
                            credentials: "include",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify({
                                socket_id: socketId,
                                channel_name: channelName,
                            }),
                        })
                            .then((res) => {
                                if (!res.ok) throw new Error(res.statusText);
                                return res.json();
                            })
                            .then((data) => callback(null, data))
                            .catch((err) => callback(err, null));
                    },
                }),
            });

            const channel = echo.private(`user.${user.id}`);

            channel.listen(".AchievementUnlocked", (payload: Achievement) => {
                setAchievement(payload);
            });

            channel.listen(".FriendRequestSent", (payload: FriendRequest) => {
                setFriendRequest({
                    id: payload.id,
                    from_name: payload.from_name,
                    from_user_id: payload.from_user_id,
                });
            });
            channel.listen(".FriendRequestCancelled", () => {
                setFriendRequest(null);
            });
            return () => {
                channel.stopListening(".AchievementUnlocked");
                echo.disconnect();
            };
        };

        load();
    }, [user]);

    return (
        <NotifyCtx.Provider
            value={{
                count,
                achievement,
                friendRequest,
                clear,
                clearFriendRequest,
            }}
        >
            {children}
        </NotifyCtx.Provider>
    );
}
