//app/components/Dashboard/DashboardClient.tsx
"use client";
import ProfileTab from "./ProfileTab";
import PhotoTab from "./PhotoTab";
import FriendsTab from "./FriendsTab";
import { cookies } from "next/headers";
import SuggestionsTab from "./SuggestionsTab";
import CheckinTab from "./CheckinTab";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { getFriends } from "@/app/actions/getFriends";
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

export default function MobileDashboard({ activeTab, page, sub }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [friends, setFriends] = useState(null);
    const [isPending, startTransition] = useTransition();

    let hasNextPage = false;
    useEffect(() => {
        startTransition(() => {
            getFriends().then(setFriends);
        });
    }, []);
    let suggestions = null;
    let checkins = null;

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
                    {tabs.map((tab) => {
                        const currentParams = new URLSearchParams(
                            searchParams.toString()
                        );
                        currentParams.set("tab", tab.key);
                        const newQuery = `?${currentParams.toString()}`;

                        return (
                            <button
                                key={tab.key}
                                onClick={() => router.push(newQuery)}
                                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                                    activeTab === tab.key
                                        ? "bg-pink-600 text-white"
                                        : "bg-gray-200 dark:bg-gray-700 text-black dark:text-white"
                                }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="mt-2">
                {activeTab === "profile" && <ProfileTab />}
                {activeTab === "photos" && (
                    <PhotoTab
                        currentPage={parseInt(page)}
                        hasNextPage={hasNextPage}
                    />
                )}

                {activeTab === "friends" && friends && (
                    <FriendsTab
                        friends={friends}
                        activeSubTab={
                            ["accepted", "incoming", "outgoing"].includes(sub)
                                ? (sub as "accepted" | "incoming" | "outgoing")
                                : "accepted"
                        }
                        onFriendChanged={() => {
                            startTransition(() => {
                                getFriends().then(setFriends);
                            });
                        }}
                    />
                )}
                {activeTab === "checkins" && (
                    <CheckinTab currentPage={parseInt(page)} />
                )}
                {activeTab === "suggestions" && <SuggestionsTab />}
            </div>
        </>
    );
}
