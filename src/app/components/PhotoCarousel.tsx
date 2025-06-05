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

        // … voeg gerust meer paden toe …
    ];
    const groups: string[][] = [];
    for (let i = 0; i < photos2.length; i += 4) {
        groups.push(photos2.slice(i, i + 4));
    }
    return (
        <div className="relative w-full">
            <Carousel>
                {/* 
          - `-ml-1`: compenseert de `pl-1` op elk CarouselItem, zodat
            het eerste item vlekkeloos aan de linkerkant begint (zonder wit)
          - De Carousel zorgt intern voor overflow en scroll‐snap
        */}
                <CarouselContent className="-ml-1">
                    {photos2.map((photo, idx) => (
                        <CarouselItem
                            key={idx}
                            className="pl-1 basis-1/2 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 flex-shrink-0"
                        >
                            {/* 
                Elke slide-item is:
                - `pl-1`: padding-left 0.25rem
                - `basis-1/2` op mobiel (= twee naast elkaar), 
                  `md:basis-1/3` op tablet (= drie naast elkaar) 
                  en `lg:basis-1/4` op desktop (= vier naast elkaar).
                - `flex-shrink-0`: voorkomt krimpen onder de ideal-basis
              */}
                            <div className="p-1">
                                <button onClick={() => setSelectedPhoto(photo)}>
                                    <img
                                        src={photo}
                                        alt={photo || `foto-${idx + 1}`}
                                        className="w-full aspect-square object-cover rounded-md"
                                    />
                                </button>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                {/* Vorige/Volgende pijltjes */}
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
