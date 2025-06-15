// src/app/profile/[id]/page.tsx

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
//import FriendActionButton from "@/app/components/FriendActionButton";
import type { Checkins, Reviews, User } from "@/app/type";
import { FriendCarousel } from "@/app/components/FriendCarousel";
import FriendshipActionsButton from "@/app/components/Friendship/FriendshipActionsButton";
import { useUser } from "@/app/context/UserContext";
//import FriendshipLabel from "@/app/components/Friendship/FriendshipLabel";

export const dynamic = "force-dynamic";
export const metadata = {
    title: "Profiel",
    description: "Bekijk het profiel van een gebruiker",
};

interface ErrorMessageProps {
    status: number;
}

interface FriendshipLists {
    incoming: Array<{ id: number; user: { id: number } }>;
    outgoing: Array<{ id: number; friend: { id: number } }>;
    accepted: Array<{ id: number; user: { id: number } }>;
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

interface Props {
    params: { id: string };
}

export default async function ProfilePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const targetId = (await params).id;
    console.log("targetId", targetId);
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) redirect("/authenticatepage");

    const [profileRes, listsRes] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/${targetId}`, {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
            next: { revalidate: 0 },
        }),
        fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/friendships`, {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
            next: { revalidate: 0 },
        }),
    ]);

    if (!profileRes.ok) {
        // error‐handling zoals jij al had
    }
    if (!listsRes.ok) {
        // ook hier error‐handling, of fallback naar lege lijsten
    }

    const profile: User = await profileRes.json();
    const lists: FriendshipLists = await listsRes.json();
    const imageUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${profile.path_image_profile}`;
    return (
        <main className="min-h-screen bg-gray-100 pb-16">
            {/* Header */}
            <div className="bg-white shadow-md">
                <div className="max-w-4xl mx-auto px-6 py-8 flex items-center space-x-6">
                    {profile.path_image_profile ? (
                        <img
                            src={imageUrl}
                            alt={profile.name}
                            className="w-24 h-24 rounded-full border-2 border-(--rust) object-cover"
                        />
                    ) : (
                        <div className="w-24 h-24 bg-gray-300 rounded-full" />
                    )}
                    <div>
                        <h1 className="text-3xl font-bold">{profile.name}</h1>
                        <p className="text-gray-500">{profile.email}</p>
                    </div>
                    <div className="ml-auto">
                        <FriendshipActionsButton
                            lists={lists}
                            targetId={parseInt(targetId)}
                        />
                    </div>
                </div>
            </div>

            {/* Stats cards */}
            <section className="max-w-4xl mx-auto px-6 mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <p className="text-2xl font-semibold">{profile.points}</p>
                    <p className="text-gray-500">Punten</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <p className="text-2xl font-semibold">
                        {profile.reviews_count}
                    </p>
                    <p className="text-gray-500">Reviews</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <p className="text-2xl font-semibold">
                        {profile.likes_count}
                    </p>
                    <p className="text-gray-500">Likes</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <p className="text-2xl font-semibold">
                        {profile.checkins_count}
                    </p>
                    <p className="text-gray-500">Check-ins</p>
                </div>
            </section>

            {/* Recent activity */}
            <section className="max-w-4xl mx-auto px-6 mt-12 space-y-8">
                <div>
                    <h2 className="text-xl font-semibold mb-4">
                        Laatste Reviews
                    </h2>
                    {/* Vervang onderstaande door je eigen Reviews-component */}
                    {profile.latest_reviews.length ? (
                        <div className="space-y-2">
                            {profile.latest_reviews.map(
                                (rev: Reviews, i: number) => (
                                    <div
                                        key={i}
                                        className="bg-white p-4 rounded-lg shadow space-y-2"
                                    >
                                        {/* Bovenaan de locatie-naam */}
                                        <h3 className="text-lg font-semibold">
                                            {rev.location_name}
                                        </h3>

                                        {/* De comment zelf */}
                                        <p className="text-gray-700">
                                            {rev.comment}
                                        </p>

                                        {/* Onderaan rechts de datum */}
                                        <div className="text-right text-sm text-gray-500">
                                            {new Date(
                                                rev.created_at
                                            ).toLocaleDateString("nl-BE", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            })}
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    ) : (
                        <p className="text-gray-500">Geen recente reviews</p>
                    )}
                </div>
                <div>
                    <h2 className="text-xl font-semibold mb-4">
                        Laatste Check-ins
                    </h2>
                    {profile.latest_checkins.length ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {profile.latest_checkins.map(
                                (ci: Checkins, i: number) => {
                                    const date = new Date(ci.created_at);
                                    const formattedDate =
                                        date.toLocaleDateString("nl-BE", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                        });
                                    return (
                                        <div
                                            key={ci.id ?? i}
                                            className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition space-y-2"
                                        >
                                            {/* Locatie-naam */}
                                            <h3 className="text-lg font-semibold">
                                                {ci.location_name}
                                            </h3>

                                            {/* Optionele foto */}
                                            {ci.photo_url && (
                                                <img
                                                    src={`${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${ci.photo_url}`}
                                                    alt={`Check-in bij ${ci.location_name}`}
                                                    className="w-full h-48 object-cover rounded"
                                                />
                                            )}

                                            {/* Datum rechtsonder */}
                                            <div className="text-right text-sm text-gray-500">
                                                {formattedDate}
                                            </div>
                                        </div>
                                    );
                                }
                            )}
                        </div>
                    ) : (
                        <p className="text-gray-500">Geen recente check-ins</p>
                    )}
                </div>
            </section>

            {/* Vriendenlijst */}
            <section className="max-w-4xl mx-auto px-6 mt-12">
                <h2 className="text-xl font-semibold mb-4">Vrienden</h2>
                {/* <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {profile.accepted_friends.map((f: FriendItem) => (
                        <Link
                            key={f.id}
                            href={`/profile/${f.id}`}
                            className="flex flex-col items-center bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
                        >
                            {f.path_image_profile ? (
                                <img
                                    src={f.path_image_profile}
                                    alt={f.name}
                                    className="w-16 h-16 rounded-full object-cover mb-2"
                                />
                            ) : (
                                <div className="w-16 h-16 bg-gray-200 rounded-full mb-2" />
                            )}
                            <span className="font-medium">{f.name}</span>
                        </Link>
                    ))}
                </div> */}
                <FriendCarousel friends={profile.friends?.accepted || []} />
            </section>
        </main>
    );
}
