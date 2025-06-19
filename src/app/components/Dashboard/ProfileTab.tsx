import { useUser } from "@/app/context/UserContext";
import Image from "next/image";
import Link from "next/link";
import { Pencil } from "lucide-react";
import {
    MapPin,
    Heart,
    MessageSquare,
    ImageIcon,
    ThumbsUp,
} from "lucide-react";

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
    };
};
const ProfileTab = async ({ user }: Props) => {
    return (
        <>
            <section className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 relative max-w-xl mx-auto">
                {/* Bewerken link rechtsboven */}
                <div className="absolute top-4 right-4">
                    <Link
                        href="/profile/edit/"
                        className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                    >
                        <Pencil />
                    </Link>
                </div>

                {/* Profiel info */}
                <div className="flex flex-col landscape:flex-row items-center landscape:items-start text-center landscape:text-left gap-4">
                    <Image
                        src={
                            user?.path_image_profile
                                ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${user.path_image_profile}`
                                : "/guest_picture.png"
                        }
                        alt="Profielfoto"
                        width={100}
                        height={100}
                        className="rounded-full border-4 border-purple-500 shadow"
                    />
                    <p className="text-gray-800 dark:text-gray-100 max-w-sm">
                        {user?.bio || "Geen bio ingesteld."}
                    </p>
                </div>
            </section>
            <section className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 relative max-w-xl mx-auto">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                    {/* Check-ins */}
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

                    {/* Likes */}
                    <div className="flex flex-col items-center">
                        <ThumbsUp
                            className={`w-5 h-5 transition-colors duration-150 ${
                                user?.likes_count
                                    ? "text-red-600"
                                    : "text-gray-400 hover:text-gray-600"
                            }`}
                        />
                        <span>{user?.likes_count}</span>
                        <span className="text-xs">Likes</span>
                    </div>

                    {/* Reviews */}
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

                    {/* Photos */}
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
                </div>
            </section>
            <section>
                <div className="mt-8 text-center">
                    <Link
                        href="/edit-password"
                        className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-full shadow-md transition-colors"
                    >
                        🔒 Verander wachtwoord
                    </Link>
                </div>
            </section>
        </>
    );
};
export default ProfileTab;
