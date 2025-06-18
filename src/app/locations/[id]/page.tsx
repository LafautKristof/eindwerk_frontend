// app/locations/[id]/page.tsx

import type { Metadata } from "next";
import type { Location, Photo } from "../../type";
import Link from "next/link";
import Reviews from "../../components/Reviews";
import Head from "next/head";
import BackButton from "@/app/components/BackButton";
import PhotoModalTrigger from "@/app/components/PhotoModalTrigger";
export const dynamic = "force-dynamic";
import {
    FaMapMarkerAlt,
    FaRegComment,
    FaThumbsUp,
    FaCheck,
} from "react-icons/fa";

import PhotoCarousel from "@/app/components/PhotoCarousel";
import LikeForm from "@/app/components/LikeForm";
import { cookies } from "next/headers";
import { MapPin, Heart, MessageSquare, ImageIcon } from "lucide-react";
import PhotoModal from "@/app/components/PhotoModal";
interface PageParams {
    id: string;
}

export async function generateMetadata({
    params: paramsPromise,
}: {
    params: Promise<PageParams>;
}): Promise<Metadata> {
    // 1) Wacht op params
    const { id } = await paramsPromise;

    // 2) Fetch data
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/locations/${id}/full`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        return {
            title: "Locatie niet gevonden",
            description: "Er is iets misgegaan bij het laden van deze locatie.",
        };
    }

    const loc: Location = await res.json();
    const description = loc.description?.slice(0, 155) ?? "";

    return {
        title: loc.name,
        description,
        openGraph: {
            title: loc.name,
            description,
            images: loc.photo ? [{ url: loc.photo, alt: loc.name }] : [],
        },
    };
}

export default async function LocationDetailPage({
    params: paramsPromise,
}: {
    params: Promise<PageParams>;
}) {
    const { id } = await paramsPromise;
    const count = 6;
    const token = (await cookies()).get("auth_token")?.value;
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/locations/${id}/full`,
        {
            cache: "no-store",
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
        }
    );
    const resPhoto = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/photos/${id}/${count}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        const status = res.status;
        return (
            <main className="p-8 text-red-600">
                <h1 className="text-xl font-semibold mb-2">Oeps…</h1>
                <p>Kon niet locaties laden (status {status}).</p>
                <Link
                    href="/locations"
                    className="text-blue-600 hover:underline mt-4 block"
                >
                    ← Terug naar overzicht
                </Link>
            </main>
        );
    }

    if (!resPhoto.ok) {
        const status = resPhoto.status;
        return (
            <main className="p-8 text-red-600">
                <h1 className="text-xl font-semibold mb-2">Oeps…</h1>
                <p>Kon niet photo laden (status {status}).</p>
                <Link
                    href="/locations"
                    className="text-blue-600 hover:underline mt-4 block"
                >
                    ← Terug naar overzicht
                </Link>
            </main>
        );
    }

    const location: Location = await res.json();
    const rawPhotos: Photo[] = await resPhoto.json();
    console.log("location in id page", location);
    const photos: Photo[] =
        rawPhotos && Array.isArray((rawPhotos as any).photos)
            ? (rawPhotos as any).photos
            : [];
    if (photos.length === 0) {
        console.warn("Geen photos‐array gevonden of lege lijst:", rawPhotos);
    }
    return (
        <>
            <div className="max-w-4xl mx-auto mt-8 mb-12 px-4 text-center">
                <h1 className="text-4xl text-center font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text drop-shadow-md mb-4">
                    Verken {location.name}
                </h1>
                <p className="text-gray-600 text-center dark:text-gray-300 text-base md:text-lg">
                    {location.description}
                </p>
            </div>

            <div className="max-w-md mx-auto mt-6 mb-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-gray-900 dark:text-white text-center">
                <div className="flex flex-col items-center">
                    <MapPin
                        className={`w-5 h-5 mb-1 ${
                            location.user_checkedin
                                ? "text-purple-600"
                                : "text-gray-400"
                        }`}
                    />
                    <span className="font-semibold">
                        {location.checkins_count}
                    </span>
                    <span className="text-xs">Check-ins</span>
                </div>
                {/* <div className="flex flex-col items-center">
                    <FaThumbsUp
                        className={`w-5 h-5 ${
                            location.user_checkedin
                                ? "text-red-600"
                                : "text-gray-400"
                        }`}
                    />
                    <span className="font-semibold">
                        {location.likes_count}
                    </span>
                    <span className="text-xs">Likes</span>
                </div> */}
                <div className="flex flex-col items-center">
                    <LikeForm
                        locationId={location.id}
                        likedUser={location.user_liked ?? false}
                        likesCount={location.likes_count ?? 0}
                    />
                </div>
                <div className="flex flex-col items-center">
                    <MessageSquare
                        className={`w-5 h-5 mb-1 ${
                            location.user_commented
                                ? "text-blue-600"
                                : "text-gray-400"
                        }`}
                    />
                    <span className="font-semibold">
                        {location.reviews?.data.length}
                    </span>
                    <span className="text-xs">Reviews</span>
                </div>
                <div className="flex flex-col items-center">
                    <ImageIcon
                        className={`w-5 h-5 mb-1 ${
                            location.user_photo
                                ? "text-orange-600"
                                : "text-gray-400"
                        }`}
                    />
                    <span className="font-semibold">
                        {location.photos_count}
                    </span>
                    <span className="text-xs">Foto's</span>
                </div>
            </div>

            <section className="max-w-3xl mx-auto p-4 pb-20 space-y-6">
                {location && <PhotoModalTrigger location={location} />}
            </section>
            <section>
                <PhotoCarousel photos={location.random_photos_user ?? []} />
            </section>

            <section>
                {location && <Reviews locationId={location.id} />}
            </section>
        </>
    );
}
