// app/components/PhotoModal.tsx
"use client";

import React from "react";

interface PhotoModalProps {
    src: string;
    alt?: string;
    open: boolean;
    onClose: () => void;
}

export default function PhotoModal({
    src,
    alt,
    open,
    onClose,
}: PhotoModalProps) {
    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="relative max-w-[90vw] max-h-[90vh] bg-white rounded-md shadow-lg"
                onClick={(e) => e.stopPropagation()}
            >
                <img
                    src={src}
                    alt={alt || "Foto"}
                    className="max-w-full max-h-[80vh] object-contain rounded-md"
                />
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-1 hover:bg-opacity-75"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}
