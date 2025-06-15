import React from "react";
import type { User } from "../type";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

import { useRouter } from "next/navigation";
import Image from "next/image";
import PhotoCarousel from "./PhotoCarousel";
import {
    handleAcceptRequest,
    handleCancelRequest,
    handleDeclineRequest,
    handleRemoveFriend,
} from "../actions/friendships";
import StarRating from "./StarRating";
interface Props {
    user: User;
}

export default function DashBoardClient({ user }: Props) {
    console.log("user", user?.friends?.outgoing);
    const tabs = [
        "dashboard",
        "photos",
        "checkins",
        "friends",
        "reviews",
        "suggestions",
    ];
    return (
        <>
            <h3 className="text-center text-2xl font-semibold">{user.name}</h3>
            <Tabs
                defaultValue="dashboard"
                className="w-full max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-6"
            >
                <div className="relative rounded-sm overflow-x-scroll h-10 bg-muted">
                    <TabsList className="absolute flex flex-row justify-stretch w-full">
                        {tabs.map((value, index) => (
                            <TabsTrigger
                                className="w-full"
                                key={`tab_trigger_${index}`}
                                value={value}
                            >
                                {value}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </div>

                <TabsContent value="dashboard">
                    <div className="grid md:grid-cols-2 gap-8 items-start mt-6">
                        <div className="flex flex-col items-center md:items-start">
                            <Image
                                src={
                                    user.path_image_profile ||
                                    "/default-avatar.png"
                                }
                                alt="Profielfoto"
                                width={200}
                                height={200}
                                className="rounded-full object-cover"
                            />

                            <p className="mt-3 text-center md:text-left text-muted-foreground">
                                {user.bio}
                            </p>
                        </div>

                        <Card className="p-4">
                            <h3 className="font-semibold mb-2">Stats</h3>
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div>
                                    <p className="text-xl font-bold">
                                        {user.points}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Punten
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xl font-bold">
                                        {user.friends?.accepted?.length}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Vrienden
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xl font-bold">
                                        {user.likes_count}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Likes
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xl font-bold">
                                        {user.reviews_count}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Reviews
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* <Card className="mt-6">
                        <h3 className="font-semibold mb-2">
                            Aanbevolen voor jou
                        </h3>
                        <div className="space-y-2">
                            {user.suggestions?.map((sug) => (
                                <div
                                    key={sug.id}
                                    className="p-3 bg-muted rounded-md flex items-center justify-between"
                                >
                                    <div>
                                        <p className="font-medium">
                                            {sug.name}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {sug.description}
                                        </p>
                                    </div>
                                    <button className="text-sm text-blue-600">
                                        Bekijk
                                    </button>
                                </div>
                            ))}
                        </div>
                    </Card>*/}
                </TabsContent>

                <TabsContent value="photos">
                    <Card>
                        <h3 className="font-semibold mb-2">Jouw foto's</h3>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            <PhotoCarousel photos={user.photos || []} />
                        </div>
                    </Card>
                </TabsContent>

                <TabsContent value="checkins">
                    <Card>
                        <h3 className="font-semibold mb-2">
                            Laatste check-ins
                        </h3>
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {user.latest_checkins.map((place) => (
                                <div
                                    key={place.id}
                                    className="min-w-[160px] relative"
                                >
                                    <div className="relative">
                                        <Image
                                            src={
                                                place.photo_url ||
                                                "/guest_picture.png"
                                            }
                                            alt={
                                                place.location_name ||
                                                "location"
                                            }
                                            width={160}
                                            height={100}
                                            className="rounded-md object-cover"
                                        />
                                    </div>
                                    <p className="text-sm font-medium mt-1">
                                        {place.location_name}
                                    </p>
                                    {place.points_earned !== undefined && (
                                        <div
                                            className="absolute top-2 left-2 text-black text-xs font-bold px-3 py-1 rounded-full shadow-md animate-bounce"
                                            style={{
                                                backgroundColor:
                                                    `${place.color}55` ||
                                                    "#10b981CC",
                                            }}
                                        >
                                            +{place.points_earned} pts
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </Card>
                </TabsContent>

                <TabsContent value="friends">
                    <Card className="bg-muted mt-6 p-4 sm:p-6">
                        <h3 className="font-semibold mb-4 text-lg">Vrienden</h3>

                        <Tabs defaultValue="accepted" className="w-full">
                            <TabsList className="flex justify-center flex-col gap-2 flex-wrap mb-4">
                                <TabsTrigger value="accepted">
                                    Vrienden
                                </TabsTrigger>
                                <TabsTrigger value="incoming">
                                    Inkomende
                                </TabsTrigger>
                                <TabsTrigger value="outgoing">
                                    uitgaande
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="accepted">
                                <div className="flex gap-4 overflow-x-auto pb-2">
                                    {user.friends?.accepted?.map((friend) => (
                                        <div
                                            key={friend.id}
                                            className=" relative flex flex-col items-center min-w-[80px]"
                                        >
                                            <Avatar>
                                                <Image
                                                    src={
                                                        friend.path_image_profile ||
                                                        "/guest_picture.png"
                                                    }
                                                    alt={friend.name}
                                                    width={56}
                                                    height={56}
                                                    className="rounded-full"
                                                />
                                            </Avatar>
                                            <p className="text-xs mt-2 text-center">
                                                {friend.name}
                                            </p>

                                            <form action={handleRemoveFriend}>
                                                <input
                                                    type="hidden"
                                                    name="friendId"
                                                    value={friend.id}
                                                />
                                                <button
                                                    className="absolute top-0 right-0 bg-red-500 text-black text-xs px-1 rounded-full"
                                                    title="Verwijder"
                                                >
                                                    x
                                                </button>
                                            </form>
                                        </div>
                                    ))}
                                </div>
                            </TabsContent>

                            <TabsContent value="incoming">
                                <div className="flex gap-4 overflow-x-auto pb-2">
                                    {user.friends?.incoming?.map((friend) => (
                                        <div
                                            key={friend.id}
                                            className="relative flex flex-col items-center min-w-[80px]"
                                        >
                                            <Avatar>
                                                <Image
                                                    src={
                                                        friend.path_image_profile ||
                                                        "/guest_picture.png"
                                                    }
                                                    alt={friend.name}
                                                    width={56}
                                                    height={56}
                                                    className="rounded-full"
                                                />
                                            </Avatar>
                                            <p className="text-xs mt-2 text-center">
                                                {friend.name}
                                            </p>
                                            <form action={handleAcceptRequest}>
                                                <input
                                                    type="hidden"
                                                    name="friendIdAccept"
                                                    value={friend.friendship_id}
                                                />
                                                <button
                                                    className="absolute top-0 right-0 bg-red-500 text-black text-xs px-1 rounded-full"
                                                    title="Accept"
                                                >
                                                    v
                                                </button>
                                            </form>
                                            <form action={handleDeclineRequest}>
                                                <input
                                                    type="hidden"
                                                    name="friendIdDecline"
                                                    value={friend.friendship_id}
                                                />
                                                <button
                                                    className="absolute top-10 right-0 bg-red-500 text-black text-xs px-1 rounded-full"
                                                    title="Decline"
                                                >
                                                    x
                                                </button>
                                            </form>
                                        </div>
                                    ))}
                                </div>
                            </TabsContent>
                            <TabsContent value="outgoing">
                                <div className="flex gap-4 overflow-x-auto pb-2">
                                    {user.friends?.outgoing?.map((friend) => (
                                        <div
                                            key={friend.id}
                                            className="relative flex flex-col items-center min-w-[80px]"
                                        >
                                            <Avatar>
                                                <Image
                                                    src={
                                                        friend.path_image_profile ||
                                                        "/guest_picture.png"
                                                    }
                                                    alt={friend.name}
                                                    width={56}
                                                    height={56}
                                                    className="rounded-full"
                                                />
                                            </Avatar>
                                            <p className="text-xs mt-2 text-center">
                                                {friend.name}
                                            </p>
                                            <form action={handleCancelRequest}>
                                                <input
                                                    type="hidden"
                                                    name="friendIdCancel"
                                                    value={friend.friendship_id}
                                                />
                                                <button
                                                    className="absolute top-0 right-0 bg-red-500 text-black text-xs px-1 rounded-full"
                                                    title="decline"
                                                >
                                                    x
                                                </button>
                                            </form>
                                        </div>
                                    ))}
                                </div>
                            </TabsContent>
                        </Tabs>
                    </Card>
                </TabsContent>
                <TabsContent value="reviews">
                    <Card>
                        <h3 className="font-semibold mb-2">Laatste Reviews</h3>
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {user.latest_reviews.length === 0 ? (
                                <p className="text-sm text-gray-500">
                                    Geen reviews gevonden.
                                </p>
                            ) : (
                                user.latest_reviews.map((review) => (
                                    <div
                                        key={review.id}
                                        className="min-w-[250px] border p-3 rounded-xl shadow"
                                    >
                                        <p className="text-sm text-muted-foreground">
                                            {review.location_name ??
                                                "Onbekende locatie"}
                                        </p>
                                        <p className="text-sm mt-1">
                                            {review.comment}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-2">
                                            {new Date(
                                                review.created_at
                                            ).toLocaleDateString("nl-NL", {
                                                day: "2-digit",
                                                month: "long",
                                                year: "numeric",
                                            })}
                                        </p>
                                        <StarRating rating={review.rating} />
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>
                </TabsContent>
                <TabsContent value="suggestions">
                    <Card>
                        <h3 className="font-semibold mb-2">Suggesties</h3>
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {user.suggestions?.length === 0 ||
                            !user.suggestions ? (
                                <p className="text-sm text-gray-500">
                                    Geen suggesties gevonden.
                                </p>
                            ) : (
                                user.suggestions.map((suggestie) => (
                                    <div
                                        key={suggestie.id}
                                        className="min-w-[250px] border p-3 rounded-xl shadow"
                                    >
                                        <p className="text-sm text-muted-foreground font-semibold">
                                            {suggestie.name ??
                                                "Onbekende locatie"}
                                        </p>
                                        <p className="text-sm mt-1 line-clamp-2">
                                            {suggestie.description}
                                        </p>

                                        {suggestie.photo && (
                                            <Image
                                                src={suggestie.photo}
                                                alt={suggestie.name}
                                                width={250}
                                                height={150}
                                                className="rounded-md mt-2 object-cover"
                                            />
                                        )}

                                        <div className="text-xs text-gray-500 mt-2 flex flex-col gap-1">
                                            <p>
                                                👍 {suggestie.likes_count} likes
                                            </p>
                                            <p>
                                                📍 {suggestie.checkins_count}{" "}
                                                check-ins
                                            </p>
                                            <StarRating
                                                rating={
                                                    suggestie.reviews_avg_rating ||
                                                    0
                                                }
                                            />
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>
                </TabsContent>
            </Tabs>
        </>
    );
}
