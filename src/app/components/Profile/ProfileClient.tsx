// app/components/Profile/ProfileClient.tsx
import { cookies } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";
import StatsTab from "./StatsTab";
import FriendshipActions from "../Friendship/FriendshipActionsButton";
import CheckinTab from "./CheckinTab";
import FriendsTab from "./FriendsTab";

const tabs = [
    { key: "stats", label: "Stats" },
    { key: "checkins", label: "Check-ins" },
    { key: "friends", label: "Vrienden" },
];

const tabDescriptions: Record<string, string> = {
    stats: "Bekijk je profielfoto, gebruikersnaam en persoonlijk tekstje.",
    checkins: "Een lijst van al je check-ins op verschillende locaties.",
    friends: "Bekijk je vriendschappen, accepteer of stuur verzoeken.",
};

type Props = {
    activeTab: string;
    page: string;
    targetId?: string;
};

const ProfileClient = async ({ activeTab, page, targetId }: Props) => {
    let checkins = null;
    let profile = null;
    let friends = null;
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) redirect("/login");

    const resProfile = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/${targetId}/profile`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    if (!resProfile.ok) throw new Error("Profiel ophalen mislukt");
    profile = await resProfile.json();

    if (activeTab === "checkins") {
        const resCheckins = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/${targetId}/checkins?page=${page}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        if (!resCheckins.ok) throw new Error("Check-ins ophalen mislukt");
        checkins = await resCheckins.json();
        console.log(checkins);
    }
    if (activeTab === "friends") {
        const resFriends = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/${targetId}/friends`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        if (!resFriends.ok) throw new Error("Vrienden ophalen mislukt");
        friends = await resFriends.json();
        console.log(friends);
    }
    return (
        <>
            <div className="max-w-4xl mx-auto mt-8 mb-2 px-4">
                {profile.friendship_status !== "self" && (
                    <div className="flex justify-center">
                        <FriendshipActions
                            status={profile.friendship_status}
                            friendshipId={profile.friendship_id}
                            targetId={profile.id}
                        />
                    </div>
                )}
                <h1 className="text-4xl text-center font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text drop-shadow-md mb-6">
                    {profile.name || "Onbekende gebruiker"}
                </h1>
                <div className="relative w-full flex flex-col items-center landscape:block landscape:h-[140px]">
                    <div className="mx-auto w-[100px] h-[100px] relative z-10">
                        <Image
                            src={
                                profile?.path_image_profile
                                    ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${profile?.path_image_profile}`
                                    : "/guest_picture.png"
                            }
                            alt="Profielfoto"
                            fill
                            style={{ objectFit: "cover" }}
                            priority
                            className="rounded-full border-4 border-purple-500 shadow object-cover"
                        />

                        <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                            ⭐ {profile.points} punten
                        </div>
                    </div>
                    <div
                        className="
                                mt-4
                                landscape:mt-0
                                landscape:absolute
                                landscape:right-[calc(50%-50px-300px)]  /* 50% - halve fotobreedte - marge */
                                landscape:top-1/2
                                landscape:-translate-y-1/2
                                
                                max-w-sm
                                text-center
                                landscape:text-left
                                w-[clamp(200px,32vw,240px)]
                            "
                    >
                        <div
                            className="text-gray-800 dark:text-gray-400 prose dark:prose-invert max-w-none"
                            dangerouslySetInnerHTML={{
                                __html:
                                    profile?.bio ||
                                    "<p>Geen bio ingesteld.</p>",
                            }}
                        />
                    </div>
                </div>
            </div>
            <div className="p-4 pt-6">
                <div className="flex flex-wrap gap-2 mb-4 justify-center">
                    {tabs.map((tab) => (
                        <a
                            key={tab.key}
                            href={`?tab=${tab.key}`}
                            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                                activeTab === tab.key
                                    ? "bg-pink-600 text-white"
                                    : "bg-gray-200 dark:bg-gray-700 text-black dark:text-white"
                            }`}
                        >
                            {tab.label}
                        </a>
                    ))}
                </div>
            </div>

            <div className="mt-2">
                {activeTab === "stats" && <StatsTab profile={profile} />}
                {activeTab === "checkins" && checkins && (
                    <CheckinTab
                        checkins={checkins}
                        currentPage={parseInt(page)}
                    />
                )}
                {activeTab === "friends" && friends && (
                    <FriendsTab
                        friends={friends}
                        currentPage={parseInt(page)}
                    />
                )}
            </div>
        </>
    );
};

export default ProfileClient;
