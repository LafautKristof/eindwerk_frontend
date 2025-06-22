"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { useUser } from "./UserContext";
import type { Channel as EchoChannel } from "laravel-echo";
import { getEchoToken } from "../actions/getEchoToken";
import { count } from "console";
interface NotifyContextValue {
    count: number;
    achievement: Achievement | null;
    friendRequest: { fromName: string } | null;
    clear: () => void;
    clearFriendRequest: () => void;
}
type Achievement = {
    title: string;
    description: string;
    icon_url: string;
};
const NotifyCtx = createContext<NotifyContextValue>({
    count: 0,
    achievement: null,
    friendRequest: null,
    clear: () => {},
    clearFriendRequest: () => {},
});
export const useNotifications = () => useContext(NotifyCtx);

export function NotificationsProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user } = useUser();
    const [achievement, setAchievement] = useState<Achievement | null>(null);
    const [friendRequest, setFriendRequest] = useState<{
        fromName: string;
    } | null>(null);
    const [count, setCount] = useState(0);
    const clear = () => setAchievement(null);
    const clearFriendRequest = () => setFriendRequest(null);
    useEffect(() => {
        if (!user) return;

        (window as any).Pusher = Pusher;
        Pusher.logToConsole = true;

        const token = getEchoToken();
        console.log("token in NotificationsProvider", token);

        const echo = new Echo({
            broadcaster: "pusher",
            key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
            cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
            authorizer: (channel: EchoChannel, options: any) => ({
                authorize: (
                    socketId: string,
                    callback: (err: any, data: any) => void
                ) => {
                    const channelName = (channel as unknown as { name: string })
                        .name;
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

        console.log("🛠️ [Notify] Binding AchievementUnlocked");
        channel.listen(".AchievementUnlocked", (payload: Achievement) => {
            setAchievement(payload);
            console.log("🏆 Achievement behaald:", payload);
        });
        console.log("🏷️ [Notify] Bound AchievementUnlocked");
        channel.listen(
            ".FriendRequestSent",
            (payload: { from_name: string }) => {
                setFriendRequest({ fromName: payload.from_name });
                setCount((count) => count + 1);
                console.log(
                    `🤝 Nieuw vriendschapsverzoek van ${payload.from_name}`
                );
            }
        );
        return () => {
            channel.stopListening(".AchievementUnlocked");

            echo.disconnect();
        };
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
