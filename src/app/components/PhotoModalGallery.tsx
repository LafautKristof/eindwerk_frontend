"use client";

import Image from "next/image";

interface Props {
    photo: string;
    onClose: () => void;
}

export default function PhotoModalGallery({ photo, onClose }: Props) {
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center">
            <div
                className="relative w-full max-w-4xl aspect-[4/3] max-h-[90vh] p-4"
                onClick={onClose}
            >
                <Image
                    src={`${BASE_URL}/storage/${photo}`}
                    alt="Vergrote foto"
                    fill
                    priority
                    className="object-contain rounded pointer-events-none"
                />
                <button
                    className="absolute top-4 right-4 z-50 text-white text-3xl font-bold animate-bounce"
                    onClick={(e) => {
                        e.stopPropagation(); // voorkomt dat klik op X ook de hele modal sluit
                        onClose();
                    }}
                >
                    &times;
                </button>
            </div>
        </div>
    );
}
