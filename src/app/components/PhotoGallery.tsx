//app/components/PhotoGallery.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { User } from "../type";
import Link from "next/link";
import BackButton from "./BackButton";

interface Photo {
    id: number;
    url: string;
    created_at?: string;
    user: User;
    location: {
        id: number;
        name: string;
    };
}

interface Props {
    categoryId: number;
    initialPhotos: Photo[];
    pagination: {
        currentPage: number;
        lastPage: number;
    };
}

export default function PhotoGallery({
    categoryId,
    initialPhotos,
    pagination,
}: Props) {
    const [photos, setPhotos] = useState<Photo[]>(initialPhotos);
    const [page, setPage] = useState(pagination.currentPage);
    const [hasMore, setHasMore] = useState(
        pagination.currentPage < pagination.lastPage
    );
    const [loading, setLoading] = useState(false);
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

    const loadMorePhotos = async () => {
        if (loading || !hasMore) return;

        setLoading(true);
        try {
            const nextPage = page + 1;
            const res = await fetch(
                `${BASE_URL}/api/categories/${categoryId}/photos?page=${nextPage}`
            );
            const data = await res.json();

            setPhotos((prev) => [...prev, ...data.data]);
            setPage(data.current_page);
            setHasMore(data.current_page < data.last_page);
        } catch (error) {
            console.error("Fout bij ophalen extra foto's:", error);
        }
        setLoading(false);
    };

    return (
        <>
            <div>
                {selectedPhoto && (
                    <div
                        key={selectedPhoto.id}
                        className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
                    >
                        {" "}
                        <button
                            className="absolute top-4 right-4 text-white text-3xl font-bold animate-bounce"
                            onClick={() => setSelectedPhoto(null)}
                        >
                            &times;
                        </button>
                        <div className="relative w-full max-w-4xl max-h-screen p-4">
                            <Image
                                src={`${BASE_URL}/storage/${selectedPhoto.url.replace(
                                    /\\/g,
                                    "/"
                                )}`}
                                alt="Vergrote foto"
                                layout="responsive"
                                width={400}
                                height={800}
                                className="object-contain w-full h-auto max-h-[80vh] rounded"
                            />

                            <div className=" mt-4 text-white text-sm text-center space-y-2">
                                {selectedPhoto.location && (
                                    <div className="group">
                                        <Link
                                            href={`/locations/${selectedPhoto.location.id}`}
                                            className="relative inline-block animate-bounce transition-all duration-500"
                                        >
                                            <span className="relative z-10 font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-blue-500 hover:to-pink-500">
                                                Klik Hier:{" "}
                                                {selectedPhoto.location.name}
                                            </span>
                                            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-blue-500 transition-all duration-300 group-hover:w-full"></span>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {photos.map((photo) => (
                        <>
                            <div
                                key={photo.id}
                                className="group w-40 h-64 relative overflow-hidden rounded shadow"
                            >
                                <Image
                                    src={`${BASE_URL}/storage/${photo.url}`}
                                    alt="Test foto"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover"
                                    priority
                                    onClick={() => setSelectedPhoto(photo)}
                                />
                                <div
                                    className="absolute bottom-0 left-0 w-full text-white text-xs p-2
            bg-black/50 backdrop-blur-sm
            opacity-100 md:opacity-0 md:group-hover:opacity-100
            transition-opacity duration-300"
                                >
                                    <div className="flex justify-between">
                                        <p className="font-semibold">
                                            {photo.user?.name ?? "Onbekend"}
                                        </p>
                                        <p>
                                            {photo.created_at &&
                                                new Date(
                                                    photo.created_at
                                                ).toLocaleDateString("nl-BE")}
                                        </p>
                                    </div>
                                    <div className="flex justify-between">
                                        <p className="text-xs flex text-center justify-center">
                                            {photo.location?.name ?? "Onbekend"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </>
                    ))}
                </div>

                {!loading && photos.length === 0 && (
                    <p className="text-center text-gray-600 mt-8">
                        Geen foto's gevonden voor deze categorie.
                    </p>
                )}

                {hasMore && (
                    <div className="flex justify-center mt-6">
                        <button
                            onClick={loadMorePhotos}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                            disabled={loading}
                        >
                            {loading ? "Laden..." : "Meer foto's laden"}
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

{
    /* <div
        key={photo.id}
        className="relative group overflow-hidden rounded shadow"
    >
        <Image
            src={`${BASE_URL}/storage/${photo.url.replace(
                /\\/g,
                "/"
            )}`}
            alt="Foto"
            width={600}
            height={600}
            className="w-full h-auto object-cover rounded shadow"
            
        />

        <div
            className="absolute bottom-0 left-0 w-full text-white text-xs p-2
            bg-black/50 backdrop-blur-sm
            opacity-100 md:opacity-0 md:group-hover:opacity-100
            transition-opacity duration-300"
        >
            <div className="flex justify-between">
                <p className="font-semibold">
                    {photo.user?.name ?? "Onbekend"}
                </p>
                <p>
                    {photo.created_at &&
                        new Date(
                            photo.created_at
                        ).toLocaleDateString("nl-BE")}
                </p>
            </div>
            <div className="flex justify-between">
                <p className="text-xs flex text-center justify-center">
                    {photo.location?.name ?? "Onbekend"}
                </p>
            </div>
        </div>
    </div> */
}
