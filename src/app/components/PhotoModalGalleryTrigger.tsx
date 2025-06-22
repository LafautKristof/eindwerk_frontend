//app/components/PhotoModalGalleryTrigger.tsx
"use client";

import PhotoModalGallery from "./PhotoModalGallery";

interface Props {
    photo: string | null;
    onClose: () => void;
}

export default function PhotoModalGalleryTrigger({ photo, onClose }: Props) {
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
    console.log("modal in galeryTrigger" + `${BASE_URL}/storage/${photo}`);
    if (!photo) return null;

    return <PhotoModalGallery photo={photo} onClose={onClose} />;
}
