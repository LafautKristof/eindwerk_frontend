"use client";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/app/components/ui/carousel";
import { Photo } from "../type";
import { useState } from "react";
import PhotoModal from "./PhotoModal";
interface PhotoCarouselProps {
    photos: Photo[];
}
const PhotoCarousel = ({ photos }: PhotoCarouselProps) => {
    const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
    console.log("BASE_URL", BASE_URL);
    const photos2: string[] = [
        "/B9718568855Z.1_20190213112928_000+GI6CVKMV3.1-0.jpg",
        "/phase_4_pont_des_trous_extramuros_apres.jpg",
        "/Pont_des_Trous1.original.jpg",
        "/pontdestrous056.jpg",
        "/Pizza-3007395.jpg",
        "/B9718568855Z.1_20190213112928_000+GI6CVKMV3.1-0.jpg",
        "/phase_4_pont_des_trous_extramuros_apres.jpg",
        "/Pont_des_Trous1.original.jpg",
        "/pontdestrous056.jpg",
        "/phase_4_pont_des_trous_extramuros_apres.jpg",
        "/Pont_des_Trous1.original.jpg",
        "/B9718568855Z.1_20190213112928_000+GI6CVKMV3.1-0.jpg",
        "/phase_4_pont_des_trous_extramuros_apres.jpg",
    ];

    const groups: Photo[][] = [];
    for (let i = 0; i < photos.length; i += 4) {
        groups.push(photos.slice(i, i + 4));
    }
    return (
        <div className="relative w-full">
            <Carousel>
                <CarouselContent className="-ml-1">
                    {photos.map((photo, idx) => (
                        <CarouselItem
                            key={idx}
                            className="pl-1 basis-1/2 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 flex-shrink-0"
                        >
                            <div className="p-1">
                                <button
                                    onClick={() => setSelectedPhoto(photo.url)}
                                >
                                    <img
                                        src={`${BASE_URL}/storage/${photo.url}`}
                                        alt={photo.url || `foto-${idx + 1}`}
                                        className="w-full aspect-square object-cover rounded-md"
                                    />
                                </button>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                <CarouselPrevious className="absolute top-1/2 left-2 -translate-y-1/2 z-10">
                    ◀
                </CarouselPrevious>
                <CarouselNext className="absolute top-1/2 right-2 -translate-y-1/2 z-10">
                    ▶
                </CarouselNext>
            </Carousel>
            <PhotoModal
                src={selectedPhoto || ""}
                alt="Geselecteerde foto"
                open={!!selectedPhoto}
                onClose={() => setSelectedPhoto(null)}
            />
        </div>
    );
};
export default PhotoCarousel;
