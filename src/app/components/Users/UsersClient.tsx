// src/app/components/UsersClient.tsx
import React from "react";
import { cookies } from "next/headers";
import Link from "next/link";
import type { User, Meta } from "@/app/type";
import Image from "next/image";

interface UsersClientProps {
    limit?: number;
    page?: number;
    filter?: Record<string, string>;
}

export default async function UsersClient({
    limit = 10,
    page = 0,
    filter = {},
}: UsersClientProps) {
    const token = (await cookies()).get("auth_token")?.value;
    const params = new URLSearchParams({
        limit: String(limit),
        page: String(page),
    });
    Object.entries(filter).forEach(([key, value]) => {
        params.set(key, value);
    });
    console.log("");
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users?${params.toString()}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
        }
    );
    if (!res.ok) {
        throw new Error("Kon gebruikers niet ophalen");
    }
    const users = await res.json();
    const imgSrc = users.path_image_profile
        ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${users.path_image_profile}`
        : "/guest_picture.png";
    console.log("Avatar URL:", imgSrc);
    console.log(users);
    return (
        <>
            <div className="flex flex-wrap justify-center gap-3 p2 pb-32">
                {users?.data?.map((user: User) => (
                    <Link
                        key={user.id}
                        href={`/profile/${user.id}`}
                        className="flex flex-col items-center hover:scale-105 transition-transform duration-150"
                    >
                        <div className="relative w-[100px] h-[100px]">
                            <Image
                                src={
                                    user.path_image_profile
                                        ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${user.path_image_profile}`
                                        : "/guest_picture.png"
                                }
                                alt="Profielfoto"
                                fill
                                style={{ objectFit: "cover" }}
                                className="rounded-full border-4 border-purple-500 shadow object-cover bg-white"
                            />

                            <div className="absolute -top-1 -right-2 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white text-xs font-semibold px-1 py-1 rounded-full shadow-lg">
                                ⭐ {user.points}
                            </div>
                        </div>
                        <div className="mt-0.5 text-center text-sm font-medium text-gray-800 dark:text-white">
                            {user.name}
                        </div>
                    </Link>
                ))}
            </div>
        </>
    );
}
