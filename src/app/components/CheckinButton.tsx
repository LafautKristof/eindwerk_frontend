"use client";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "../context/UserLocationContext";
import { useLocationProximityChecker } from "../hooks/useLocationProximityChecker";
import { useUserCheckins } from "../hooks/useUserCheckins";
import { toast } from "react-toastify";
import { CheckinModal } from "./CheckinModal";
import type { Location } from "../type";
import { useUser } from "../context/UserContext";

export function CheckinButton({ locations }: { locations: Location[] }) {
    const { user } = useUser();
    const { checkedLocations, isLoading, refetch } = useUserCheckins();
    const [showModal, setShowModal] = useState(false);
    const { location: userPos, permission } = useLocation();
    const { magInchecken, locatie } = useLocationProximityChecker(
        userPos,
        locations
    );

    useEffect(() => {
        if (!magInchecken || !locatie || isLoading) {
            return;
        }
        if (checkedLocations.includes(locatie.id)) {
            return;
        }
        const key = `toasted-location-${locatie.id}`;
        if (!sessionStorage.getItem(key)) {
            toast.info(`📍 Je bent vlakbij ${locatie.name}!`, {
                position: "top-center",
            });
            sessionStorage.setItem(key, "true");
        }
    }, [magInchecken, locatie, checkedLocations, isLoading]);

    if (isLoading) return null;
    if (!locatie) return null;
    if (checkedLocations.includes(locatie.id)) return null;
    if (permission !== "granted" || !magInchecken) return null;

    return (
        <>
            <button
                onClick={() => setShowModal(true)}
                className="px-4 py-2 bg-(--rust) text-white rounded hover:bg-(--teracota) flex items-center justify-center"
            >
                Check-in bij {locatie.name}
            </button>
            {showModal && (
                <CheckinModal
                    locatie={locatie}
                    onClose={() => setShowModal(false)}
                    onCheckin={() => {
                        refetch();
                        setShowModal(false);
                    }}
                />
            )}
        </>
    );
}
