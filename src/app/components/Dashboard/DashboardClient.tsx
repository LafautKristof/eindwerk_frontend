//app/components/Dashboard/DashboardClient.tsx
import ProfileTab from "./ProfileTab";
import PhotoTab from "./PhotoTab";
import FriendsTab from "./FriendsTab";
import { cookies } from "next/headers";
import SuggestionsTab from "./SuggestionsTab";
import CheckinTab from "./CheckinTab";
const tabs = [
    { key: "profile", label: "Profiel" },
    { key: "photos", label: "Photos" },
    { key: "friends", label: "Vrienden" },
    { key: "checkins", label: "Check-ins" },
    { key: "suggestions", label: "Suggesties" },
];

const tabDescriptions: Record<string, string> = {
    profile: "Bekijk je profielfoto,stats en persoonlijk bio.",
    photos: "Een fotolijst van al je check-ins op verschillende locaties.",
    friends: "Bekijk je vriendschappen, accepteer of stuur verzoeken.",
    checkins: "Lees je eigen reviews terug met locatie.",
    suggestions: "Ontdek nieuwe locaties op basis van je interesses.",
};

type Props = {
    activeTab: string;
    page: string;
    sub: string;
};

export default async function MobileDashboard({ activeTab, page, sub }: Props) {
    const token = (await cookies()).get("auth_token")?.value;
    console.log("token in dashboard", token);
    let checkinPhotos = [];
    let user = null;
    let hasNextPage = false;
    let friends = null;
    let suggestions = null;
    let checkins = null;
    if (activeTab === "profile") {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/profile`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                },
                cache: "no-store",
            }
        );

        if (!res.ok) throw new Error("Profiel ophalen mislukt");
        user = await res.json();
    }
    if (activeTab === "photos") {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/photos?page=${page}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                },
                cache: "no-store",
            }
        );

        if (!res.ok) throw new Error("Checkins ophalen mislukt");
        const result = await res.json();

        checkinPhotos = result.data;
        hasNextPage = result.next_page_url !== null;
    }
    if (activeTab === "friends") {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/friends`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                },
                cache: "no-store",
            }
        );
        if (!res.ok) throw new Error("Vrienden ophalen mislukt");
        const result = await res.json();

        friends = result;
    }
    if (activeTab === "suggestions") {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/suggestions`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                },
                cache: "no-store",
            }
        );
        if (!res.ok) throw new Error("Reviews ophalen mislukt");
        const result = await res.json();
        console.log("result reviews", result);
        suggestions = result;
    }
    if (activeTab === "checkins") {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/dashboard/user/checkins?page=${page}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                },
                cache: "no-store",
            }
        );
        if (!res.ok) throw new Error("Checkins ophalen mislukt");
        checkins = await res.json();

        checkinPhotos = checkins.data;
        hasNextPage = checkins.next_page_url !== null;
    }

    return (
        <>
            <div className="max-w-4xl mx-auto mt-8 mb-2 px-4 text-center">
                <h1 className="text-4xl text-center font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text drop-shadow-md mb-4">
                    Dashboard
                </h1>
                <p className="text-gray-600 text-center dark:text-gray-300 text-base md:text-lg">
                    {tabDescriptions[activeTab]}
                </p>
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
                {activeTab === "profile" && <ProfileTab user={user} />}
                {activeTab === "photos" && (
                    <PhotoTab
                        photos={checkinPhotos}
                        currentPage={parseInt(page)}
                        hasNextPage={hasNextPage}
                    />
                )}

                {activeTab === "friends" && friends && (
                    <FriendsTab
                        accepted={friends.accepted}
                        incoming={friends.incoming}
                        outgoing={friends.outgoing}
                        activeSubTab={
                            ["accepted", "incoming", "outgoing"].includes(sub)
                                ? (sub as "accepted" | "incoming" | "outgoing")
                                : "accepted"
                        }
                        page={page}
                    />
                )}
                {activeTab === "checkins" && checkins && (
                    <CheckinTab
                        checkins={checkins}
                        currentPage={parseInt(page)}
                    />
                )}
                {activeTab === "suggestions" && suggestions && (
                    <SuggestionsTab suggestions={suggestions} />
                )}
            </div>
        </>
    );
}
