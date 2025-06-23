//app/components/Dashboard/PhotoTab.tsx
"use client";

import FlippingPhotoCard from "../FlippingPhotoCard";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { getPhotos } from "@/app/actions/getPhoto";
import LoaderComponent from "../LoaderComponent";
type Props = {
    currentPage: number;
    hasNextPage: boolean;
};

export default function PhotoTab({ currentPage, hasNextPage }: Props) {
    const [photos, setPhotos] = useState<any[]>([]);
    const [loading, startTransition] = useTransition();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        startTransition(() => {
            getPhotos(currentPage).then((data) => {
                setPhotos(data.data);
                setIsLoading(false);
            });
        });
    }, [currentPage]);
    return (
        <div className="space-y-4">
            {isLoading && <LoaderComponent />}
            {!isLoading && photos.length === 0 && (
                <div className="flex flex-col items-center justify-center text-center p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-md border border-zinc-200 dark:border-zinc-700">
                    <div className="mb-4 text-5xl text-blue-500 dark:text-blue-400"></div>

                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                        Nog geen foto's gevonden
                    </h3>

                    <p className="text-gray-500 dark:text-gray-300 mb-4 max-w-xs">
                        Je hebt nog geen foto's gedeeld. Ontdek unieke locaties
                        in België en maak je eerste check-in!
                    </p>

                    <Link
                        href="/locations"
                        className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-semibold px-6 py-2 rounded-full shadow hover:brightness-110 transition"
                    >
                        Ontdek locaties
                    </Link>
                </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {photos.map((photo) => (
                    <FlippingPhotoCard key={photo.id} photo={photo} />
                ))}
            </div>
            <div className="flex justify-center gap-4 mt-6 mb-30">
                {currentPage > 1 && (
                    <a
                        href={`?tab=checkins&page=${currentPage - 1}`}
                        className="flex items-center justify-center w-12 h-12 rounded-full text-white text-2xl shadow-lg transition-transform bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:scale-105"
                        title="Vorige pagina"
                    >
                        ←
                    </a>
                )}

                {hasNextPage && (
                    <a
                        href={`?tab=checkins&page=${currentPage + 1}`}
                        className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white text-2xl shadow-lg hover:scale-105 transition-transform"
                        title="Volgende pagina"
                    >
                        →
                    </a>
                )}
            </div>
        </div>
    );
}
