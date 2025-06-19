import { Stats } from "fs";
import Badge from "@/app/components/Badge";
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
    };
};
const StatsTab = async ({ profile }: Props) => {
    return (
        <div className="mt-6 flex flex-wrap justify-center gap-3 mb-32">
            <Badge
                icon="🖼️"
                label="Foto's"
                value={profile?.photos_count ?? 0}
            />
            <Badge
                icon="📍"
                label="Check-ins"
                value={profile?.checkins_count ?? 0}
            />
            <Badge
                icon="🤝"
                label="Vrienden"
                value={profile?.accepted_friendships_count ?? 0}
            />
            <Badge
                icon="⭐"
                label="Reviews"
                value={profile?.reviews_count ?? 0}
            />
            <Badge icon="❤️" label="Likes" value={profile?.likes_count ?? 0} />
        </div>
    );
};
export default StatsTab;
