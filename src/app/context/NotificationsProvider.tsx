// "use client";

// import React, { createContext, useContext, useEffect, useState } from "react";
// import Echo from "laravel-echo";
// import Pusher from "pusher-js";
// import { useUser } from "./UserContext";

// interface NotifyContextValue {
//     count: number;
// }

// const NotifyCtx = createContext<NotifyContextValue>({ count: 0 });
// export const useNotifications = () => useContext(NotifyCtx);

// function getCookie(name: string): string | undefined {
//     const match = document.cookie.match(
//         new RegExp(
//             "(^|; )" +
//                 name.replace(/([.$?*|{}()[\]\\/+^])/g, "\\$1") +
//                 "=([^;]*)"
//         )
//     );
//     return match ? decodeURIComponent(match[2]) : undefined;
// }

// export function NotificationsProvider({
//     children,
// }: {
//     children: React.ReactNode;
// }) {
//     const { user } = useUser();
//     const [count, setCount] = useState(0);

//     useEffect(() => {
//         if (!user) return;

//         // 1) Haal initieel aantal inkomende verzoeken op
//         (async () => {
//             try {
//                 const res = await fetch("/api/friendships/friends", {
//                     method: "GET",
//                     credentials: "include",
//                 });
//                 if (!res.ok) throw new Error(`Status ${res.status}`);
//                 const data = await res.json();
//                 // data.incoming is array van pending requests TO jou
//                 setCount(
//                     Array.isArray(data.incoming) ? data.incoming.length : 0
//                 );
//             } catch (err) {
//                 console.error("Kon incoming requests niet laden:", err);
//             }
//         })();

//         // 2) Stel Pusher/Echo in voor live updates
//         (window as any).Pusher = Pusher;
//         Pusher.logToConsole = true;
//         const token = getCookie("jwt_token") || getCookie("auth_token") || "";

//         const echo = new Echo({
//             broadcaster: "pusher",
//             key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
//             cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
//             authorizer: (channel, options) => ({
//                 authorize: (
//                     socketId: string,
//                     callback: (err: any, data: any) => void
//                 ) => {
//                     fetch("/api/broadcasting/auth", {
//                         method: "POST",
//                         credentials: "include",
//                         headers: {
//                             "Content-Type": "application/json",
//                             Authorization: `Bearer ${token}`,
//                         },
//                         body: JSON.stringify({
//                             socket_id: socketId,
//                             channel_name: channel.name,
//                         }),
//                     })
//                         .then((res) => {
//                             if (!res.ok) throw new Error(res.statusText);
//                             return res.json();
//                         })
//                         .then((data) => callback(null, data))
//                         .catch((err) => callback(err, null));
//                 },
//             }),
//         });

//         const channel = echo.private(`user.${user.id}`);

//         console.log(`🔌 [Notify] Subscribed to channel: ${channel.name}`);

//         console.log("🛠️ [Notify] Binding FriendRequestSent");
//         channel.listen("FriendRequestSent", (payload) => {
//             console.log("✅ FriendRequestSent callback fired", payload);
//             setCount((c) => c + 1);
//         });
//         console.log("🏷️ [Notify] Bound FriendRequestSent");

//         console.log("🛠️ [Notify] Binding FriendRequestAccepted");
//         channel.listen("FriendRequestAccepted", (payload) => {
//             console.log("✅ FriendRequestAccepted callback fired", payload);
//             setCount((c) => Math.max(0, c - 1));
//         });
//         console.log("🏷️ [Notify] Bound FriendRequestAccepted");

//         console.log("🛠️ [Notify] Binding FriendRequestDeclined");
//         channel.listen("FriendRequestDeclined", (payload) => {
//             console.log("✅ FriendRequestDeclined callback fired", payload);
//             setCount((c) => Math.max(0, c - 1));
//         });
//         console.log("🏷️ [Notify] Bound FriendRequestDeclined");

//         return () => {
//             channel.stopListening("FriendRequestSent");
//             channel.stopListening("FriendRequestDeclined");
//             channel.stopListening("FriendRequestAccepted");
//             echo.disconnect();
//         };
//     }, [user]);

//     return (
//         <NotifyCtx.Provider value={{ count }}>{children}</NotifyCtx.Provider>
//     );
// }
