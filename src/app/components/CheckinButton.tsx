"use client";
import { useState, useEffect } from "react";
import { useLocation } from "../context/UserLocationContext";
import { useLocationProximityChecker } from "../hooks/useLocationProximityChecker";
import { useUserCheckins } from "../hooks/useUserCheckins";
import { toast } from "react-toastify";
import { CheckinModal } from "./CheckinModal";
import type { Location } from "../type";

export function CheckinButton({ locations }: { locations: Location[] }) {
    // 1) Haal user‐checkins (altijd)
    const { checkedLocations, isLoading } = useUserCheckins();
    // 2) Lokale state voor modal
    const [showModal, setShowModal] = useState(false);
    // 3) Geolocation‐context
    const { location: userPos, permission } = useLocation();
    // 4) Proximity check
    const { magInchecken, locatie } = useLocationProximityChecker(
        userPos,
        locations
    );

    // 5) Toast wanneer user dichtbij komt (altijd, maar pas effect)
    useEffect(() => {
        if (magInchecken && locatie && !checkedLocations.includes(locatie.id)) {
            toast.info(`📍 Je bent vlakbij ${locatie.name}!`, {
                position: "top-center",
            });
        }
    }, [magInchecken, locatie]);

    // **VOORWAARDEN**: wachten op load, locatie bekend, niet eerder ingecheckt, permissie, dichtbij
    if (isLoading) return null;
    if (!locatie) return null;
    if (checkedLocations.includes(locatie.id)) return null;
    if (permission !== "granted" || !magInchecken) return null;

    return (
        <>
            <button
                onClick={() => setShowModal(true)}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
                Check-in bij {locatie.name}
            </button>
            {showModal && (
                <CheckinModal
                    locatie={locatie}
                    onClose={() => setShowModal(false)}
                />
            )}
        </>
    );
}
