//app/components/Profile/StatsTab.tsx
import Badge from "@/app/components/Badge";
import { Achievements } from "@/app/type";
import Image from "next/image";
import {
    Handshake,
    ImageIcon,
    MapPin,
    MessageSquare,
    ThumbsUp,
    Trophy,
} from "lucide-react";
type Props = {
    profile?: {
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
        accepted_friendships_count: number;
        friendship_status:
            | "self"
            | "none"
            | "accepted"
            | "incoming"
            | "outgoing";
        friendship_id: number | null;
        achievements: Achievements[];
    };
};
const StatsTab = async ({ profile }: Props) => {
    console.log("profile", profile);
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
    return (
        <>
            <div className="mt-6 flex flex-wrap justify-center gap-3 mb-32">
                <Badge
                    icon={<ImageIcon />}
                    label="Foto's"
                    value={profile?.photos_count ?? 0}
                />
                <Badge
                    icon={<MapPin />}
                    label="Check-ins"
                    value={profile?.checkins_count ?? 0}
                />
                <Badge
                    icon={<Handshake />}
                    label="Vrienden"
                    value={profile?.accepted_friendships_count ?? 0}
                />
                <Badge
                    icon={<MessageSquare />}
                    label="Reviews"
                    value={profile?.reviews_count ?? 0}
                />
                <Badge
                    icon={<ThumbsUp />}
                    label="Likes"
                    value={profile?.likes_count ?? 0}
                />
                <Badge
                    icon={<Trophy />}
                    label="Achievements"
                    value={profile?.achievements.length ?? 0}
                />
            </div>
            <section className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6 relative max-w-xl mx-auto">
                <h2 className="text-2xl font-semibold mb-4">Achievements</h2>
                {profile?.achievements.map((achievement, index) => (
                    <div
                        key={achievement.id + index}
                        className="flex items-center gap-4 mb-4"
                    >
                        <Image
                            src={`${BASE_URL}/storage/${achievement.icon_url}`}
                            alt={achievement.title}
                            width={48}
                            height={48}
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
export default StatsTab;
