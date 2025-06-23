// app/components/PhotoModal.tsx
"use client";

import Image from "next/image";

interface Props {
    photo: string;
    onClose: () => void;
}

export default function PhotoModal({ photo, onClose }: Props) {
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
            <div
                className="relative w-full max-w-4xl aspect-[4/3] max-h-[80vh]"
                onClick={onClose}
            >
                <Image
                    src={`${BASE_URL}/storage/${photo}`}
                    alt="Vergrote foto"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority
                    className="object-contain w-full h-auto max-h-[80vh] rounded pointer-events-none"
                />
                <button
                    className="absolute top-4 right-4 z-50 text-white text-3xl font-bold animate-bounce"
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                    }}
                >
                    &times;
                </button>
            </div>
        </div>
    );
}
