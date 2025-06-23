// app/components/FitBelgium.tsx

import { useEffect } from "react";
import { useMap } from "react-leaflet";

function FitBelgiumBounds() {
    const map = useMap();

    useEffect(() => {
        const belgiumBounds: [[number, number], [number, number]] = [
            [49.5, 3.2],
            [51.51, 5.9],
        ];

        const w = window.innerWidth;
        const padding = w < 700 ? 20 : w < 1024 ? 50 : 100;
        map.fitBounds(belgiumBounds, {
            padding: [padding, padding],
            maxZoom: 40,
        });
    }, [map]);

    return null;
}

export default FitBelgiumBounds;
