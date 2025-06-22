// app/context/UserLocationContext.tsx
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
    permission: PermissionState;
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

        let intervalId: number;

        navigator.permissions.query({ name: "geolocation" }).then((status) => {
            setPermission(status.state);

            if (status.state === "granted" || status.state === "prompt") {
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

                intervalId = window.setInterval(() => {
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
                        {
                            enableHighAccuracy: true,
                            maximumAge: 0,
                            timeout: 5000,
                        }
                    );
                }, 10000);
            }

            status.onchange = () => {
                setPermission(status.state);
                if (status.state === "denied" && intervalId !== undefined) {
                    clearInterval(intervalId);
                }
            };
        });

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
