// app/hooks/useLocationProximityChecker.ts
import { useState, useEffect } from "react";
import type { GeoLocation } from "../context/UserLocationContext";
import type { Location } from "../type";
import { getDistanceFromLatLongInKm } from "../lib/geo";

/**
 * Result of proximity check
 */
export interface ProximityResult {
    magInchecken: boolean;
    locatie: Location | null;
}

/**
 * Hook to determine if user is within 50 meters of any locatie
 * @param userPos Current user geolocation (lat/lng)
 * @param locaties Array of cultural locations
 */
export function useLocationProximityChecker(
    userPos: GeoLocation | null,
    locaties: Location[]
): ProximityResult {
    const [closest, setClosest] = useState<Location | null>(null);
    const [magInchecken, setMagInchecken] = useState(false);

    useEffect(() => {
        if (!userPos || locaties.length === 0) {
            setMagInchecken(false);
            setClosest(null);
            return;
        }

        let found: Location | null = null;
        for (const loc of locaties) {
            const afstand = getDistanceFromLatLongInKm(
                userPos.latitude,
                userPos.longitude,
                loc.latitude,
                loc.longitude
            );

            if (afstand < 0.05) {
                found = loc;
                break;
            }
        }

        setMagInchecken(found !== null);
        setClosest(found);
    }, [userPos, locaties]);

    return { magInchecken, locatie: closest };
}
