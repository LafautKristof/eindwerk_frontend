//app/components/FriendsRequestCount.tsx
"use client";
import Link from "next/link";

export default function FriendsNavLink() {
    return (
        <Link href="/friends" className="relative px-3 py-1">
            Vrienden
        </Link>
    );
}
