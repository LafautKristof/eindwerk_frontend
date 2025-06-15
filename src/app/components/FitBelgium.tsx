// 1) Maak dit component onderin je LocationMap.tsx:

import { useEffect } from "react";
import { useMap } from "react-leaflet";

// Dit component doet niets in de UI, maar roept wél je kaart aan
function FitBelgiumBounds() {
    const map = useMap();

    useEffect(() => {
        // Definieer SW/NE hoeken van België
        const belgiumBounds: [[number, number], [number, number]] = [
            [49.5, 3.2], // zuidwest-grens
            [51.51, 5.9], // noordoost-grens
        ];

        // Bepaal padding op basis van schermbreedte
        const w = window.innerWidth;
        const padding = w < 700 ? 20 : w < 1024 ? 50 : 100;

        // Laat de kaart automatisch in- en uitzoomen
        map.fitBounds(belgiumBounds, {
            padding: [padding, padding],
            maxZoom: 40,
        });
    }, [map]);

    return null;
}

export default FitBelgiumBounds;
