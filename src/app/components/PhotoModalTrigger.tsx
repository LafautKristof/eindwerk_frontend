//app/components/PhotoModalTrigger.tsx
"use client";

import { useEffect, useState } from "react";
import PhotoModal from "./PhotoModal";
import { Location } from "../type";
import Image from "next/image";

interface Props {
    location: Location;
}

export default function PhotoModalTrigger({ location }: Props) {
    const [open, setOpen] = useState(false);

    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

    useEffect(() => {
        if (open) {
            document.body.classList.add("modal-open");
        } else {
            document.body.classList.remove("modal-open");
        }

        return () => {
            document.body.classList.remove("modal-open");
        };
    }, [open]);

    return (
        <>
            <Image
                src={`${BASE_URL}/storage/${location.photo}`}
                width={800}
                height={800}
                onClick={() => setOpen(true)}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="cursor-pointer rounded shadow w-full"
                alt="Locatie preview"
                priority
            />

            {open && (
                <PhotoModal
                    photo={location.photo}
                    onClose={() => setOpen(false)}
                />
            )}
        </>
    );
}
