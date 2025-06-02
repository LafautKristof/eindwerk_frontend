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
    // console.log("location test", location);
    useEffect(() => {
        // 1) Check of de API's beschikbaar zijn
        if (!("permissions" in navigator) || !("geolocation" in navigator)) {
            setPermission("denied");
            return;
        }

        let intervalId: number;

        // 2) Vraag de permissie status op
        navigator.permissions.query({ name: "geolocation" }).then((status) => {
            setPermission(status.state);

            // 3) Als we toegang hebben/verzoeken mogen, start interval
            if (status.state === "granted" || status.state === "prompt") {
                // Direct één keer ophalen
                navigator.geolocation.getCurrentPosition(
                    (pos) => {
                        setLocation({
                            latitude: pos.coords.latitude,
                            longitude: pos.coords.longitude,
                        });
                    },
                    () => {
                        setPermission("denied");
                    },
                    { enableHighAccuracy: true, maximumAge: 0, timeout: 5000 }
                );

                // Daarna elke 10 seconden opnieuw
                intervalId = window.setInterval(() => {
                    navigator.geolocation.getCurrentPosition(
                        (pos) => {
                            // console.log(
                            //     "Nieuwe fix:",
                            //     pos.coords.latitude,
                            //     pos.coords.longitude,
                            //     "tijd:",
                            //     new Date().toLocaleTimeString()
                            // );
                            setLocation({
                                latitude: pos.coords.latitude,
                                longitude: pos.coords.longitude,
                            });
                        },
                        () => {
                            setPermission("denied");
                        },
                        {
                            enableHighAccuracy: true,
                            maximumAge: 0,
                            timeout: 5000,
                        }
                    );
                }, 10000);
            }

            // 4) Luister naar permissie-wijzigingen
            status.onchange = () => {
                setPermission(status.state);
                if (status.state === "denied" && intervalId !== undefined) {
                    clearInterval(intervalId);
                }
            };
        });

        // 5) Cleanup bij unmount
        return () => {
            if (intervalId !== undefined) {
                clearInterval(intervalId);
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
