// app/components/Dashboard/ProfileTab.tsx
import Image from "next/image";
import Link from "next/link";
import { Pencil, Trophy } from "lucide-react";
import { MapPin, MessageSquare, ImageIcon, ThumbsUp } from "lucide-react";
import { Achievements } from "@/app/type";
import { getProfile } from "@/app/actions/getProfile";
import { useEffect, useState, useTransition } from "react";

type Props = {
    user?: {
        id: number;
        bio: string;
        email: string;

        name: string;
        path_image_profile: string;
        points: number;
        reviews_count: number;
        likes_count: number;
        photos_count: number;
        checkins_count: number;
        achievements: Achievements[];
    };
};
type UserType = Props["user"];
const ProfileTab = () => {
    const [user, setUser] = useState<UserType | null>(null);
    const [loading, startTransition] = useTransition();

    useEffect(() => {
        startTransition(() => {
            getProfile().then((data) => setUser(data));
        });
    }, []);

    if (!user) {
        return <p className="text-center text-gray-500">Laden...</p>;
    }

    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
    return (
        <>
            <section className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 relative max-w-xl mx-auto">
                <div className="relative flex flex-col items-center justify-center bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 mt-4 mb-6 w-full max-w-md mx-auto border border-zinc-200 dark:border-zinc-700">
                    <div className="absolute top-4 right-4">
                        <Link
                            id="edit-button"
                            href="/dashboard/edit"
                            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                        >
                            <Pencil />
                        </Link>
                    </div>

                    <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                        {user?.name}
                    </h1>

                    <div className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white text-3xl md:text-4xl font-bold shadow-lg w-24 h-24 md:w-32 md:h-32">
                        {user?.points ? (
                            <span className="text-center">{user.points}</span>
                        ) : (
                            <span className="text-center">0</span>
                        )}
                    </div>

                    <p className="mt-2 text-muted-foreground">Punten</p>
                </div>

                <div className="flex flex-col landscape:flex-row items-center justify-center text-center  gap-4">
                    <div
                        className="text-gray-800  dark:text-gray-100 max-w-sm prose prose-sm dark:prose-invert"
                        dangerouslySetInnerHTML={{
                            __html: user?.bio || "<p>Geen bio ingesteld.</p>",
                        }}
                    />
                </div>
            </section>
            <section className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 relative max-w-xl mx-auto">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                    <div className="flex flex-col items-center">
                        <MapPin
                            className={`w-6 h-6 mb-1 ${
                                user?.checkins_count
                                    ? "text-purple-600"
                                    : "text-gray-400"
                            }`}
                        />
                        <span className="font-semibold">
                            {user?.checkins_count}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            Check-ins
                        </span>
                    </div>

                    <div className="flex flex-col items-center">
                        <ThumbsUp
                            className={`w-5 h-5 transition-colors duration-150 ${
                                user?.likes_count
                                    ? "text-red-600"
                                    : "text-gray-400"
                            }`}
                        />
                        <span>{user?.likes_count}</span>
                        <span className="text-xs">Likes</span>
                    </div>

                    <div className="flex flex-col items-center">
                        <MessageSquare
                            className={`w-6 h-6 mb-1 ${
                                user?.reviews_count
                                    ? "text-blue-600"
                                    : "text-gray-400"
                            }`}
                        />
                        <span className="font-semibold">
                            {user?.reviews_count}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            Reviews
                        </span>
                    </div>

                    <div className="flex flex-col items-center">
                        <ImageIcon
                            className={`w-6 h-6 mb-1 ${
                                user?.photos_count
                                    ? "text-orange-600"
                                    : "text-gray-400"
                            }`}
                        />
                        <span className="font-semibold">
                            {user?.photos_count}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            Foto's
                        </span>
                    </div>
                    <div className="flex flex-col items-center">
                        <Trophy
                            className={`w-6 h-6 mb-1 ${
                                user?.achievements.length
                                    ? "text-green-600"
                                    : "text-gray-400"
                            }`}
                        />
                        <span className="font-semibold">
                            {user?.photos_count}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            Foto's
                        </span>
                    </div>
                </div>
            </section>
            <section className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 relative max-w-xl mx-auto">
                <h2 className="text-2xl font-semibold mb-4">Achievements</h2>{" "}
                {user?.achievements.map((achievement, index) => (
                    <div
                        key={`${achievement.id}-${index}`}
                        className="flex items-center gap-4 mb-4"
                    >
                        <Image
                            width={48}
                            height={48}
                            src={`${BASE_URL}/storage/${achievement.icon_url}`}
                            alt={achievement.title}
                            className="w-12 h-12 rounded-full"
                        />
                        <div>
                            <h3 className="text-lg font-semibold">
                                {achievement.title}
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                                {achievement.description}
                            </p>
                        </div>
                    </div>
                ))}
            </section>
        </>
    );
};
export default ProfileTab;
