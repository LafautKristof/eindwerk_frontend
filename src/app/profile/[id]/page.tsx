// src/app/profile/[id]/page.tsx

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
//import FriendActionButton from "@/app/components/FriendActionButton";
import type { Checkins, Reviews, User } from "@/app/type";
import { FriendCarousel } from "@/app/components/FriendCarousel";
import FriendshipActionsButton from "@/app/components/Friendship/FriendshipActionsButton";
import { useUser } from "@/app/context/UserContext";
import { act } from "react";
import ProfileClient from "@/app/components/Profile/ProfileClient";
//import FriendshipLabel from "@/app/components/Friendship/FriendshipLabel";

export const dynamic = "force-dynamic";
export const metadata = {
    title: "Profiel",
    description: "Bekijk het profiel van een gebruiker",
};

interface ErrorMessageProps {
    status: number;
}

function ErrorMessage({ status }: ErrorMessageProps) {
    return (
        <main className="min-h-screen flex items-center justify-center bg-red-50">
            <div className="bg-white p-8 rounded-lg shadow-md text-red-700">
                <h1 className="text-2xl font-semibold mb-4">Oeps…</h1>
                <p className="mb-6">Fout {status} bij laden profiel.</p>
                <Link href="/ranking" className="text-blue-600 hover:underline">
                    ← Terug naar ranking
                </Link>
            </div>
        </main>
    );
}

export default async function ProfilePage({
    params,
    searchParams,
}: {
    params: { id: string };
    searchParams: { tab?: string; page?: string };
}) {
    const allowedTabs = ["stats", "checkins", "friends", "reviews"];

    const targetId = params.id;
    const activeTab = allowedTabs.includes(searchParams.tab || "")
        ? searchParams.tab!
        : "stats";
    const page = searchParams.page ?? "1";
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) redirect("/authenticatepage");

    return (
        // <main className="p-4 max-w-xl mx-auto">
        //     <div className="flex items-center gap-4 mb-6">
        //         <img
        //             src={
        //                 profile.path_image_profile
        //                     ? imageUrl
        //                     : "/guest_picture.png"
        //             }
        //             alt={profile.name}
        //             className="w-20 h-20 rounded-full border-2 border-purple-500 object-cover"
        //         />
        //         <div>
        //             <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        //                 {profile.name}
        //             </h1>
        //             {profile.bio && (
        //                 <p className="text-gray-700 dark:text-gray-300 text-sm mt-1">
        //                     {profile.bio}
        //                 </p>
        //             )}
        //         </div>
        //     </div>

        //     {/* Voeg hier de friendship action toe */}
        //     <div className="mb-4">
        //         <FriendshipActionsButton lists={lists} targetId={profile.id} />
        //     </div>

        //     {/* Hier kun je eventueel vrienden tonen */}
        //     <div className="mb-6">
        //         <FriendCarousel friends={profile.friends?.accepted || []} />
        //     </div>

        //     {/* Je kan ook check-ins of reviews van de gebruiker hieronder tonen */}
        // </main>
        <ProfileClient activeTab={activeTab} page={page} targetId={targetId} />
    );
}
