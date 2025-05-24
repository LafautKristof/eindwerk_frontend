"use client";

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
} from "react";

export interface GeoLocation {
    latitude: number;
    longitude: number;
}

interface LocationContextValue {
    location: GeoLocation | null;
    permission: PermissionState; // 'granted' | 'denied' | 'prompt'
}

const LocationContext = createContext<LocationContextValue | undefined>(
    undefined
);

export function LocationProvider({ children }: { children: ReactNode }) {
    const [location, setLocation] = useState<GeoLocation | null>(null);
    const [permission, setPermission] = useState<PermissionState>("prompt");

    useEffect(() => {
        if (!("permissions" in navigator) || !("geolocation" in navigator)) {
            setPermission("denied");
            return;
        }

        let watcherId: number;

        navigator.permissions.query({ name: "geolocation" }).then((status) => {
            setPermission(status.state);

            if (status.state === "granted" || status.state === "prompt") {
                watcherId = navigator.geolocation.watchPosition(
                    (pos) => {
                        setLocation({
                            latitude: pos.coords.latitude,
                            longitude: pos.coords.longitude,
                        });
                    },
                    () => {
                        setPermission("denied");
                    },
                    {
                        enableHighAccuracy: true, // probeer GPS (op apparaten die dat hebben)
                        maximumAge: 0, // geen oude posities hergebruiken
                        timeout: 10000, // max 10s wachten op een update
                    }
                );
            }

            status.onchange = () => {
                setPermission(status.state);
            };
        });

        return () => {
            if (watcherId !== undefined) {
                navigator.geolocation.clearWatch(watcherId);
            }
        };
    }, []);

    return (
        <LocationContext.Provider value={{ location, permission }}>
            {children}
        </LocationContext.Provider>
    );
}

export function useLocation() {
    const ctx = useContext(LocationContext);
    if (!ctx)
        throw new Error(
            "useLocation moet binnen LocationProvider gebruikt worden"
        );
    return ctx;
}
