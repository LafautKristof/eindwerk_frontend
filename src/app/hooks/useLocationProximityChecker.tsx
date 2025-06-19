// app/hooks/useLocationProximityChecker.ts
import { useState, useEffect } from "react";
import type { GeoLocation } from "../context/UserLocationContext";
import type { Location } from "../type";
import { getDistanceFromLatLongInKm } from "../lib/geo";

export interface ProximityResult {
    magInchecken: boolean;
    locatie: Location | null;
}

export function useLocationProximityChecker(
    userPos: GeoLocation | null,
    locaties: Location[],
    checkedIds: number[] = []
): ProximityResult {
    const [closest, setClosest] = useState<Location | null>(null);
    const [magInchecken, setMagInchecken] = useState(false);
    //   console.log("locaties", locaties);
    useEffect(() => {
        if (!userPos || locaties.length === 0) {
            setMagInchecken(false);
            setClosest(null);
            return;
        }

        let closestLocation: Location | null = null;
        let shortestDistance = Infinity;

        for (const loc of locaties) {
            if (checkedIds.includes(loc.id)) continue;
            const afstand = getDistanceFromLatLongInKm(
                userPos.latitude,
                userPos.longitude,
                loc.latitude,
                loc.longitude
            );
            // console.log(`📍 ${loc.name} op ${afstand.toFixed(2)} km`);
            if (afstand < 50.05 && afstand < shortestDistance) {
                shortestDistance = afstand;
                closestLocation = loc;
            }
        }

        setMagInchecken(closestLocation !== null);
        setClosest(closestLocation);
    }, [userPos, locaties]);

    return { magInchecken, locatie: closest };
}
