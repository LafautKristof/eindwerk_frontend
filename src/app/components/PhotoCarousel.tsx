"use client";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/app/components/ui/carousel";
import { useState } from "react";
import PhotoModal from "./PhotoModal";

const PhotoCarousel = () => {
    const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

    // Vaste lijst met foto-URL’s (jouw “photos2”)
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

    // Foto’s opdelen in groepjes van 2
    const groupsOfTwo: string[][] = [];
    for (let i = 0; i < photos2.length; i += 2) {
        groupsOfTwo.push(photos2.slice(i, i + 2));
    }

    return (
        <div className="relative w-full">
            <Carousel>
                <CarouselContent className="-ml-1">
                    {groupsOfTwo.map((group, slideIdx) => (
                        <CarouselItem
                            key={slideIdx}
                            className="pl-1 flex space-x-2"
                        >
                            {group.map((url, idxInGroup) => (
                                <div key={idxInGroup} className="flex-1 p-1">
                                    <button
                                        onClick={() => setSelectedPhoto(url)}
                                    >
                                        <img
                                            src={url}
                                            alt={`foto-${
                                                slideIdx * 2 + idxInGroup + 1
                                            }`}
                                            className="w-full aspect-square object-cover rounded-md"
                                        />
                                    </button>
                                </div>
                            ))}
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
