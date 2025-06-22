// app/components/Location/MiniLocationMapWrapper.tsx
"use client";

import dynamic from "next/dynamic";
import type { Location } from "@/app/type";

const LocationMap = dynamic(() => import("./LocationMap"), {
    ssr: false,
});

interface Props {
    locations: Location[];
    selectedLocation?: Location | null;
    fullscreen?: boolean;
    autoZoomToBelgium?: boolean;
}

export default function LocationMapWrapper(props: Props) {
    return <LocationMap {...props} />;
}
