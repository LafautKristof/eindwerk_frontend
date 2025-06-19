"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star, MessageSquare, MapPin, Camera } from "lucide-react";
import { hexToRGBA } from "@/app/lib/color";
import { Photo } from "@/app/type";
import StarRating from "./StarRating";
import PhotoModal from "./PhotoModal";

interface Props {
    photo: Photo;
}

export default function FlippingPhotoCard({ photo }: Props) {
    const [flipped, setFlipped] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

    return (
        <div
            className="w-full h-full flex items-center justify-center cursor-pointer pl-2 pr-2 perspective"
            onClick={() => setFlipped(!flipped)}
        >
            <motion.div
                className="w-64 h-60 relative transition-transform duration-700"
                animate={{ rotateY: flipped ? 180 : 0 }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Front */}
                <div className="absolute w-full h-full backface-hidden rounded-lg overflow-hidden">
                    <div className="relative h-full w-full">
                        <Image
                            src={`${BASE_URL}/storage/${photo.url}`}
                            alt="Check-in foto"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Back */}
                <div className="absolute w-full h-full backface-hidden rotate-y-180 border rounded-lg shadow-md overflow-hidden">
                    {/* Neutrale achtergrondlaag */}
                    <div className="absolute inset-0 bg-white/70 dark:bg-gray-900/80" />

                    {/* Content met transparante kleurlaag */}
                    <div
                        className="absolute inset-0 z-10 flex flex-col p-4 text-sm text-gray-900 dark:text-white"
                        style={{
                            backgroundColor: hexToRGBA(
                                photo.color || "#6b7280",
                                0.25
                            ),
                        }}
                    >
                        {/* Bovenkant */}
                        <div className="flex items-center gap-2 mb-2">
                            <MapPin className="w-4 h-4" />
                            <span className="text-base font-semibold">
                                {photo.location_name ?? "Onbekend"}
                            </span>
                        </div>

                        {/* Midden: Review gecentreerd */}
                        {photo.review && (
                            <div className="flex-1 flex items-center justify-center">
                                <div className="prose prose-sm dark:prose-invert text-center max-w-xs">
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: photo.review,
                                        }}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Onderkant: Rating + Datum */}
                        <div className="flex items-center justify-between text-xs mt-2">
                            {photo.rating !== undefined && (
                                <div className="flex items-center gap-1">
                                    <StarRating rating={photo.rating} />
                                </div>
                            )}
                            <p>
                                {photo.created_at
                                    ? new Date(
                                          photo.created_at
                                      ).toLocaleDateString("nl-BE", {
                                          day: "2-digit",
                                          month: "2-digit",
                                          year: "numeric",
                                      })
                                    : ""}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modal bij klik op icoontje */}
                {openModal && (
                    <PhotoModal
                        photo={photo.url}
                        onClose={() => setOpenModal(false)}
                    />
                )}
            </motion.div>
        </div>
    );
}
