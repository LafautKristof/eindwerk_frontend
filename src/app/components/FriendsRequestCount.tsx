"use client";
import Link from "next/link";
//import { useNotifications } from "../context/NotificationsProvider";

export default function FriendsNavLink() {
    //const { count } = useNotifications();
    return (
        <Link href="/friends" className="relative px-3 py-1">
            Vrienden
            {/* {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                    {count}
                </span>
            )} */}
        </Link>
    );
}
