// app/locations/[id]/page.tsx
import type { Metadata } from "next";
import type { Location, Photo } from "../../type";
import Link from "next/link";
import Reviews from "../../components/Reviews";
import Head from "next/head";
import BackButton from "@/app/components/BackButton";
export const dynamic = "force-dynamic";
import {
    FaMapMarkerAlt,
    FaRegComment,
    FaThumbsUp,
    FaCheck,
} from "react-icons/fa";
import PhotoThumbnail from "@/app/components/PhotoThumbnail";
import PhotoCarousel from "@/app/components/PhotoCarousel";
import LikeForm from "@/app/components/LikeForm";
import { cookies } from "next/headers";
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
    console.log(location);
    const photos: Photo[] =
        rawPhotos && Array.isArray((rawPhotos as any).photos)
            ? (rawPhotos as any).photos
            : [];
    if (photos.length === 0) {
        console.warn("Geen photos‐array gevonden of lege lijst:", rawPhotos);
    }
    return (
        <>
            <Head>
                <title>Check-in bij {location.name}</title>
                <meta
                    property="og:title"
                    content={`Check-in bij ${location.name}`}
                />
                <meta
                    property="og:description"
                    content={location.description}
                />
                <meta property="og:image" content={location.photo} />
                <meta
                    property="og:url"
                    content={`https://example.com/locatie/${location.id}`}
                />
                <meta name="twitter:card" content="summary_large_image" />
            </Head>
            <article className="max-w-3xl mx-auto p-4 pb-40 space-y-6">
                {/* 1) Terug‐knop + titel */}
                <div className="flex items-center justify-between">
                    <BackButton />
                    <h1 className="text-2xl font-bold">{location.name}</h1>
                </div>

                {location.photo && (
                    <PhotoThumbnail
                        src={location.photo}
                        alt={location.name}
                        description={location.description}
                    />
                )}
                <PhotoCarousel photos={location.random_photos_user ?? []} />

                <div className="bg-gray-50 p-4 rounded-lg shadow">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold mb-2">Info</h2>{" "}
                        <div className="flex justify-center items-center text-xs text-gray-500 space-x-6">
                            <div className="flex items-center gap-1">
                                <FaRegComment
                                    className={`w-4 h-4 ${
                                        location.user_commented
                                            ? "text-blue-600"
                                            : ""
                                    }`}
                                />{" "}
                                <span>{location.reviews?.length ?? 0}</span>
                            </div>

                            {/* <div className="flex items-center gap-1">
                            <FaThumbsUp
                                className={`w-4 h-4 ${
                                    location.user_liked ? "text-red-600" : ""
                                }`}
                            />
                            <span>{location.likes_count}</span>
                        </div> */}
                            <LikeForm
                                locationId={location.id}
                                likedUser={location.user_liked ?? false}
                                likesCount={location.likes_count ?? 0}
                            />
                            <div className="flex items-center gap-1">
                                <FaCheck
                                    className={`w-4 h-4 ${
                                        location.user_checkedin
                                            ? "text-green-600"
                                            : ""
                                    }`}
                                />
                                <span>{location.checkins_count}</span>
                            </div>
                        </div>
                    </div>
                    <ul className="text-sm text-gray-600 space-y-1">
                        {location.street && location.number && (
                            <li>
                                <strong>Straat:</strong> {location.street}{" "}
                                {location.number}
                            </li>
                        )}
                        {location.postal_code && (
                            <li>
                                <strong>Postcode:</strong>{" "}
                                {location.postal_code}
                            </li>
                        )}
                        {location.city && (
                            <li>
                                <strong>Plaats:</strong> {location.city}
                            </li>
                        )}
                        {location.province && (
                            <li>
                                <strong>Provincie:</strong> {location.province}
                            </li>
                        )}
                    </ul>
                </div>

                {/* 6) Reviews, Likes en Checkins (in eigen sectie) */}
                <div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <Reviews reviews={location.reviews ?? []} />
                    </div>
                </div>
            </article>
        </>
    );
}
