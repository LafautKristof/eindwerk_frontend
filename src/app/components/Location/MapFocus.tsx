import React, { useEffect } from "react";
import { useMap } from "react-leaflet";
import type { Location } from "@/app/type";
const MapFocus: React.FC<{ location: Location }> = ({ location }) => {
    const map = useMap();

    useEffect(() => {
        map.whenReady(() => {
            map.setView([location.latitude, location.longitude], 14, {
                animate: true,
            });
        });
    }, [location, map]);

    return null;
};

export default MapFocus;
