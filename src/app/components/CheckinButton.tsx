"use client";
import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/app/components/ui/hover-card";
import { useEffect, useState } from "react";
import { useLocation } from "@/app/context/UserLocationContext";
import { useLocationList } from "@/app/context/LocationListContext";
import { useLocationProximityChecker } from "@/app/hooks/useLocationProximityChecker";
import { CheckinModal } from "@/app/components/CheckinModal";
import { useUserCheckins } from "../hooks/useUserCheckins";
export default function CheckInButton() {
    const { location } = useLocation();
    const { locations } = useLocationList();
    const { checkedLocations, refetch } = useUserCheckins(); // 👈 hier komt jouw hook binnen
    const { magInchecken, locatie } = useLocationProximityChecker(
        location,
        locations,
        checkedLocations
    );

    const [modalOpen, setModalOpen] = useState(false);
    const [checkinJustDone, setCheckinJustDone] = useState(false);
    const handleOpen = () => {
        setModalOpen(true);
    };
    const handleCheckinComplete = () => {
        refetch(); // 👈 na het inchecken haal je de nieuwste data op
        setCheckinJustDone(true);
    };
    const shouldShowButton =
        magInchecken &&
        locatie &&
        !checkedLocations.includes(locatie.id) &&
        !checkinJustDone;
    // if (!magInchecken || !locatie || checkedLocations.includes(locatie.id)) {
    //     return null;
    // }
    // useEffect(() => {
    //     if (magInchecken && locatie && !checkedLocations.includes(locatie.id)) {
    //         if (!modalHasBeenOpened) {
    //             setModalOpen(true);
    //             setModalHasBeenOpened(true); // ✅ voorkom heropening
    //         }
    //     }
    // }, [magInchecken, locatie, checkedLocations, modalHasBeenOpened]);

    // useEffect(() => {
    //     // Reset 'modalHasBeenOpened' alleen als we uit de check-in zone zijn gegaan
    //     if (!magInchecken) {
    //         setModalHasBeenOpened(false);
    //     }
    // }, [magInchecken]);

    return (
        <>
            <div className="fixed bottom-4 left-4 z-50">
                <button
                    onClick={handleOpen}
                    className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:brightness-110 transition-all animate-pulse"
                >
                    Check in
                </button>
            </div>

            {modalOpen && locatie && (
                <CheckinModal
                    locatie={locatie}
                    onClose={() => {
                        setModalOpen(false);
                        // setModalHasBeenOpened(false);
                    }}
                    onCheckin={handleCheckinComplete}
                />
            )}
        </>
    );
}
