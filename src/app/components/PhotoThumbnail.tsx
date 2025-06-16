// app/components/PhotoThumbnail.tsx
"use client";

import { useState } from "react";
import Image from "next/image";

interface PhotoThumbnailProps {
    src: string;
    alt: string;
    description: string;
    width?: number;
    height?: number;
}

export default function PhotoThumbnail({
    src,
    alt,
    description,
    width = 800,
    height = 500,
}: PhotoThumbnailProps) {
    const [showDesc, setShowDesc] = useState(false);
    console.log("src in thumbnail", src);
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
    return (
        <div
            className="relative w-full h-[250px] md:h-[400px] rounded overflow-hidden cursor-pointer"
            onMouseEnter={() => setShowDesc(true)}
            onMouseLeave={() => setShowDesc(false)}
            onClick={() => setShowDesc((prev) => !prev)}
        >
            <Image
                src={`${BASE_URL}/storage/${src}`}
                alt={alt}
                fill
                className="object-cover"
            />

            {showDesc && (
                <div
                    className={`
    absolute bottom-0 left-0 w-full 
    bg-black bg-opacity-60 text-white p-2 
    transition-transform duration-2000 
    ${showDesc ? "translate-y-0" : "translate-y-full"}
  `}
                >
                    <p className="text-center">
                        {description.length > 50
                            ? description.substring(0, 50) + "..."
                            : description}
                    </p>
                </div>
            )}
        </div>
    );
}
