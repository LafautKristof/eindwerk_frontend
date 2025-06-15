// app/components/ProximityNotifier.tsx
"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useLocation } from "../context/UserLocationContext";
import { useLocationList } from "../context/LocationListContext";
import { useUserCheckins } from "../hooks/useUserCheckins";
import { useLocationProximityChecker } from "../hooks/useLocationProximityChecker";
import { CheckinModal } from "./CheckinModal";

export default function ProximityNotifier() {
    const { location: userPos } = useLocation();
    const { locations, loading } = useLocationList();
    const { checkedLocations, refetch } = useUserCheckins();

    const { magInchecken, locatie } = useLocationProximityChecker(
        userPos,
        locations
    );
    const [laatsteGemeldId, setLaatsteGemeldId] = useState<number | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        if (
            magInchecken &&
            locatie &&
            !checkedLocations.includes(locatie.id) &&
            locatie.id !== laatsteGemeldId &&
            !modalOpen
        ) {
            if (navigator.vibrate) navigator.vibrate([150, 100, 150]);

            const audio = new Audio("/proximity.mp3");
            audio.play().catch(() => {});

            toast.info(
                `📍 Je bent vlakbij ${locatie.name}! Klik om in te checken.`,
                {
                    onClick: () => setModalOpen(true),
                    autoClose: 5000,
                }
            );

            setLaatsteGemeldId(locatie.id);
        }

        if (!magInchecken) {
            setLaatsteGemeldId(null);
        }
    }, [magInchecken, locatie, checkedLocations, modalOpen]);
    if (loading) return null;
    return (
        <>
            {modalOpen && locatie && (
                <CheckinModal
                    locatie={{ id: locatie.id, name: locatie.name }}
                    onClose={() => setModalOpen(false)}
                    onCheckin={() => {
                        toast.success("Check-in geregistreerd ✅");
                        refetch();
                        setModalOpen(false);
                    }}
                />
            )}
        </>
    );
}
