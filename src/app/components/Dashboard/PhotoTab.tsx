import { Photo } from "@/app/type";
import FlippingPhotoCard from "../FlippingPhotoCard";

type Props = {
    photos: Photo[];
    currentPage: number;
    hasNextPage: boolean;
};

export default function PhotoTab({ photos, currentPage, hasNextPage }: Props) {
    console.log("Rendering PhotoTab with photos:", photos);
    return (
        <div className="space-y-4">
            {photos.length === 0 && (
                <p className="text-center text-gray-500 dark:text-gray-300">
                    Je hebt nog geen foto's toegevoegd.
                </p>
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

                {/* Meer laden knop */}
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
