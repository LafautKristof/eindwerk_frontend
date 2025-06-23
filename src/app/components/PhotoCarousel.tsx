//app/components/PhotoCarousel.tsx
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
import Image from "next/image";
import PhotoModalGalleryTrigger from "./PhotoModalGalleryTrigger";
interface PhotoCarouselProps {
    photos: Photo[];
}
const PhotoCarousel = ({ photos }: PhotoCarouselProps) => {
    const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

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
                                    <Image
                                        src={`${BASE_URL}/storage/${photo.url}`}
                                        alt={photo.url || `foto-${idx + 1}`}
                                        className="w-full aspect-square object-cover rounded-md"
                                        width={500}
                                        height={500}
                                    />
                                </button>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                <CarouselPrevious className="absolute top-1/2 left-2 -translate-y-1/2 z-10">
                    <Image
                        src="back-button.png"
                        alt="back"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        width={32}
                        height={32}
                    />
                </CarouselPrevious>
                <CarouselNext className="absolute top-1/2 right-2 -translate-y-1/2 z-10">
                    <Image
                        src="next-button.png"
                        alt="next"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        width={32}
                        height={32}
                    />
                </CarouselNext>
            </Carousel>

            <PhotoModalGalleryTrigger
                photo={selectedPhoto}
                onClose={() => setSelectedPhoto(null)}
            />
        </div>
    );
};

export default PhotoCarousel;
