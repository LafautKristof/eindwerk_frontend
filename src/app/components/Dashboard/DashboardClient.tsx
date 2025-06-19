import { useState, useEffect } from "react";
import ProfileTab from "./ProfileTab";
import PhotoTab from "./PhotoTab";
import FriendsTab from "./FriendsTab";
import { cookies } from "next/headers";
import type { Friend } from "@/app/type";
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
    profile: "Bekijk je profielfoto, gebruikersnaam en persoonlijk tekstje.",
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
        // console.log("res.status", res.status);
        // console.log("res.ok", res.ok);
        if (!res.ok) throw new Error("Profiel ophalen mislukt");
        user = await res.json();
        //  console.log("result profile", user);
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
        //   console.log("result checkins", result);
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
        //console.log("result friends", result);
        friends = result;
        //console.log("friends", friends);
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

        // <>
        //     <h3 className="text-center text-2xl font-semibold">{user.name}</h3>
        //     <Tabs
        //         defaultValue="dashboard"
        //         className="w-full max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-6"
        //     >
        //         <div className="relative rounded-sm overflow-x-scroll h-10 bg-muted">
        //             <TabsList className="absolute flex flex-row justify-stretch w-full">
        //                 {tabs.map((value, index) => (
        //                     <TabsTrigger
        //                         className="w-full"
        //                         key={`tab_trigger_${index}`}
        //                         value={value}
        //                     >
        //                         {value}
        //                     </TabsTrigger>
        //                 ))}
        //             </TabsList>
        //         </div>

        //         <TabsContent value="dashboard">
        //             <div className="grid md:grid-cols-2 gap-8 items-start mt-6">
        //                 <div className="flex flex-col items-center md:items-start">
        //                     <Image
        //                         src={
        //                             user.path_image_profile ||
        //                             "/default-avatar.png"
        //                         }
        //                         alt="Profielfoto"
        //                         width={200}
        //                         height={200}
        //                         className="rounded-full object-cover"
        //                     />

        //                     <p className="mt-3 text-center md:text-left text-muted-foreground">
        //                         {user.bio}
        //                     </p>
        //                 </div>

        //                 <Card className="p-4">
        //                     <h3 className="font-semibold mb-2">Stats</h3>
        //                     <div className="grid grid-cols-2 gap-4 text-center">
        //                         <div>
        //                             <p className="text-xl font-bold">
        //                                 {user.points}
        //                             </p>
        //                             <p className="text-sm text-muted-foreground">
        //                                 Punten
        //                             </p>
        //                         </div>
        //                         <div>
        //                             <p className="text-xl font-bold">
        //                                 {user.friends?.accepted?.length}
        //                             </p>
        //                             <p className="text-sm text-muted-foreground">
        //                                 Vrienden
        //                             </p>
        //                         </div>
        //                         <div>
        //                             <p className="text-xl font-bold">
        //                                 {user.likes_count}
        //                             </p>
        //                             <p className="text-sm text-muted-foreground">
        //                                 Likes
        //                             </p>
        //                         </div>
        //                         <div>
        //                             <p className="text-xl font-bold">
        //                                 {user.reviews_count}
        //                             </p>
        //                             <p className="text-sm text-muted-foreground">
        //                                 Reviews
        //                             </p>
        //                         </div>
        //                     </div>
        //                 </Card>
        //             </div>

        //             {/* <Card className="mt-6">
        //                 <h3 className="font-semibold mb-2">
        //                     Aanbevolen voor jou
        //                 </h3>
        //                 <div className="space-y-2">
        //                     {user.suggestions?.map((sug) => (
        //                         <div
        //                             key={sug.id}
        //                             className="p-3 bg-muted rounded-md flex items-center justify-between"
        //                         >
        //                             <div>
        //                                 <p className="font-medium">
        //                                     {sug.name}
        //                                 </p>
        //                                 <p className="text-sm text-muted-foreground">
        //                                     {sug.description}
        //                                 </p>
        //                             </div>
        //                             <button className="text-sm text-blue-600">
        //                                 Bekijk
        //                             </button>
        //                         </div>
        //                     ))}
        //                 </div>
        //             </Card>*/}
        //         </TabsContent>

        //         <TabsContent value="photos">
        //             <Card>
        //                 <h3 className="font-semibold mb-2">Jouw foto's</h3>
        //                 <div className="flex gap-2 overflow-x-auto pb-2">
        //                     <PhotoCarousel photos={user.photos || []} />
        //                 </div>
        //             </Card>
        //         </TabsContent>

        //         <TabsContent value="checkins">
        //             <Card>
        //                 <h3 className="font-semibold mb-2">
        //                     Laatste check-ins
        //                 </h3>
        //                 <div className="flex gap-3 overflow-x-auto pb-2">
        //                     {user.latest_checkins.map((place) => (
        //                         <div
        //                             key={place.id}
        //                             className="min-w-[160px] relative"
        //                         >
        //                             <div className="relative">
        //                                 <Image
        //                                     src={
        //                                         place.photo_url ||
        //                                         "/guest_picture.png"
        //                                     }
        //                                     alt={
        //                                         place.location_name ||
        //                                         "location"
        //                                     }
        //                                     width={160}
        //                                     height={100}
        //                                     className="rounded-md object-cover"
        //                                 />
        //                             </div>
        //                             <p className="text-sm font-medium mt-1">
        //                                 {place.location_name}
        //                             </p>
        //                             {place.points_earned !== undefined && (
        //                                 <div
        //                                     className="absolute top-2 left-2 text-black text-xs font-bold px-3 py-1 rounded-full shadow-md animate-bounce"
        //                                     style={{
        //                                         backgroundColor:
        //                                             `${place.color}55` ||
        //                                             "#10b981CC",
        //                                     }}
        //                                 >
        //                                     +{place.points_earned} pts
        //                                 </div>
        //                             )}
        //                         </div>
        //                     ))}
        //                 </div>
        //             </Card>
        //         </TabsContent>

        //         <TabsContent value="friends">
        //             <Card className="bg-muted mt-6 p-4 sm:p-6">
        //                 <h3 className="font-semibold mb-4 text-lg">Vrienden</h3>

        //                 <Tabs defaultValue="accepted" className="w-full">
        //                     <TabsList className="flex justify-center flex-col gap-2 flex-wrap mb-4">
        //                         <TabsTrigger value="accepted">
        //                             Vrienden
        //                         </TabsTrigger>
        //                         <TabsTrigger value="incoming">
        //                             Inkomende
        //                         </TabsTrigger>
        //                         <TabsTrigger value="outgoing">
        //                             uitgaande
        //                         </TabsTrigger>
        //                     </TabsList>

        //                     <TabsContent value="accepted">
        //                         <div className="flex gap-4 overflow-x-auto pb-2">
        //                             {user.friends?.accepted?.map((friend) => (
        //                                 <div
        //                                     key={friend.id}
        //                                     className=" relative flex flex-col items-center min-w-[80px]"
        //                                 >
        //                                     <Avatar>
        //                                         <Image
        //                                             src={
        //                                                 friend.path_image_profile ||
        //                                                 "/guest_picture.png"
        //                                             }
        //                                             alt={friend.name}
        //                                             width={56}
        //                                             height={56}
        //                                             className="rounded-full"
        //                                         />
        //                                     </Avatar>
        //                                     <p className="text-xs mt-2 text-center">
        //                                         {friend.name}
        //                                     </p>

        //                                     <form action={handleRemoveFriend}>
        //                                         <input
        //                                             type="hidden"
        //                                             name="friendId"
        //                                             value={friend.id}
        //                                         />
        //                                         <button
        //                                             className="absolute top-0 right-0 bg-red-500 text-black text-xs px-1 rounded-full"
        //                                             title="Verwijder"
        //                                         >
        //                                             x
        //                                         </button>
        //                                     </form>
        //                                 </div>
        //                             ))}
        //                         </div>
        //                     </TabsContent>

        //                     <TabsContent value="incoming">
        //                         <div className="flex gap-4 overflow-x-auto pb-2">
        //                             {user.friends?.incoming?.map((friend) => (
        //                                 <div
        //                                     key={friend.id}
        //                                     className="relative flex flex-col items-center min-w-[80px]"
        //                                 >
        //                                     <Avatar>
        //                                         <Image
        //                                             src={
        //                                                 friend.path_image_profile ||
        //                                                 "/guest_picture.png"
        //                                             }
        //                                             alt={friend.name}
        //                                             width={56}
        //                                             height={56}
        //                                             className="rounded-full"
        //                                         />
        //                                     </Avatar>
        //                                     <p className="text-xs mt-2 text-center">
        //                                         {friend.name}
        //                                     </p>
        //                                     <form action={handleAcceptRequest}>
        //                                         <input
        //                                             type="hidden"
        //                                             name="friendIdAccept"
        //                                             value={friend.friendship_id}
        //                                         />
        //                                         <button
        //                                             className="absolute top-0 right-0 bg-red-500 text-black text-xs px-1 rounded-full"
        //                                             title="Accept"
        //                                         >
        //                                             v
        //                                         </button>
        //                                     </form>
        //                                     <form action={handleDeclineRequest}>
        //                                         <input
        //                                             type="hidden"
        //                                             name="friendIdDecline"
        //                                             value={friend.friendship_id}
        //                                         />
        //                                         <button
        //                                             className="absolute top-10 right-0 bg-red-500 text-black text-xs px-1 rounded-full"
        //                                             title="Decline"
        //                                         >
        //                                             x
        //                                         </button>
        //                                     </form>
        //                                 </div>
        //                             ))}
        //                         </div>
        //                     </TabsContent>
        //                     <TabsContent value="outgoing">
        //                         <div className="flex gap-4 overflow-x-auto pb-2">
        //                             {user.friends?.outgoing?.map((friend) => (
        //                                 <div
        //                                     key={friend.id}
        //                                     className="relative flex flex-col items-center min-w-[80px]"
        //                                 >
        //                                     <Avatar>
        //                                         <Image
        //                                             src={
        //                                                 friend.path_image_profile ||
        //                                                 "/guest_picture.png"
        //                                             }
        //                                             alt={friend.name}
        //                                             width={56}
        //                                             height={56}
        //                                             className="rounded-full"
        //                                         />
        //                                     </Avatar>
        //                                     <p className="text-xs mt-2 text-center">
        //                                         {friend.name}
        //                                     </p>
        //                                     <form action={handleCancelRequest}>
        //                                         <input
        //                                             type="hidden"
        //                                             name="friendIdCancel"
        //                                             value={friend.friendship_id}
        //                                         />
        //                                         <button
        //                                             className="absolute top-0 right-0 bg-red-500 text-black text-xs px-1 rounded-full"
        //                                             title="decline"
        //                                         >
        //                                             x
        //                                         </button>
        //                                     </form>
        //                                 </div>
        //                             ))}
        //                         </div>
        //                     </TabsContent>
        //                 </Tabs>
        //             </Card>
        //         </TabsContent>
        //         <TabsContent value="reviews">
        //             <Card>
        //                 <h3 className="font-semibold mb-2">Laatste Reviews</h3>
        //                 <div className="flex gap-3 overflow-x-auto pb-2">
        //                     {user.latest_reviews.length === 0 ? (
        //                         <p className="text-sm text-gray-500">
        //                             Geen reviews gevonden.
        //                         </p>
        //                     ) : (
        //                         user.latest_reviews.map((review) => (
        //                             <div
        //                                 key={review.id}
        //                                 className="min-w-[250px] border p-3 rounded-xl shadow"
        //                             >
        //                                 <p className="text-sm text-muted-foreground">
        //                                     {review.location_name ??
        //                                         "Onbekende locatie"}
        //                                 </p>
        //                                 <p className="text-sm mt-1">
        //                                     {review.comment}
        //                                 </p>
        //                                 <p className="text-xs text-gray-400 mt-2">
        //                                     {new Date(
        //                                         review.created_at
        //                                     ).toLocaleDateString("nl-NL", {
        //                                         day: "2-digit",
        //                                         month: "long",
        //                                         year: "numeric",
        //                                     })}
        //                                 </p>
        //                                 <StarRating rating={review.rating} />
        //                             </div>
        //                         ))
        //                     )}
        //                 </div>
        //             </Card>
        //         </TabsContent>
        //         <TabsContent value="suggestions">
        //             <Card>
        //                 <h3 className="font-semibold mb-2">Suggesties</h3>
        //                 <div className="flex gap-3 overflow-x-auto pb-2">
        //                     {user.suggestions?.length === 0 ||
        //                     !user.suggestions ? (
        //                         <p className="text-sm text-gray-500">
        //                             Geen suggesties gevonden.
        //                         </p>
        //                     ) : (
        //                         user.suggestions.map((suggestie) => (
        //                             <div
        //                                 key={suggestie.id}
        //                                 className="min-w-[250px] border p-3 rounded-xl shadow"
        //                             >
        //                                 <p className="text-sm text-muted-foreground font-semibold">
        //                                     {suggestie.name ??
        //                                         "Onbekende locatie"}
        //                                 </p>
        //                                 <p className="text-sm mt-1 line-clamp-2">
        //                                     {suggestie.description}
        //                                 </p>

        //                                 {suggestie.photo && (
        //                                     <Image
        //                                         src={suggestie.photo}
        //                                         alt={suggestie.name}
        //                                         width={250}
        //                                         height={150}
        //                                         className="rounded-md mt-2 object-cover"
        //                                     />
        //                                 )}

        //                                 <div className="text-xs text-gray-500 mt-2 flex flex-col gap-1">
        //                                     <p>
        //                                         👍 {suggestie.likes_count} likes
        //                                     </p>
        //                                     <p>
        //                                         📍 {suggestie.checkins_count}{" "}
        //                                         check-ins
        //                                     </p>
        //                                     <StarRating
        //                                         rating={
        //                                             suggestie.reviews_avg_rating ||
        //                                             0
        //                                         }
        //                                     />
        //                                 </div>
        //                             </div>
        //                         ))
        //                     )}
        //                 </div>
        //             </Card>
        //         </TabsContent>
        //     </Tabs>
        // </>
    );
}
