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
    const [showPreview, setShowPreview] = useState(false);
    const [previewManueelGesloten, setPreviewManueelGesloten] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [checkinJustDone, setCheckinJustDone] = useState(false);
    const handleOpen = () => {
        setModalOpen(true);
    };
    const handleCheckinComplete = () => {
        refetch(); // 👈 na het inchecken haal je de nieuwste data op
        setCheckinJustDone(true);
    };
    useEffect(() => {
        const isClosed =
            localStorage.getItem("checkinPreviewClosed") === "true";
        setShowPreview(!isClosed);
        setPreviewManueelGesloten(isClosed); // toon alleen als het nog niet eerder gesloten werd
    }, []);
    const handleClosePreview = () => {
        localStorage.setItem("checkinPreviewClosed", "true");
        setShowPreview(false);
        setPreviewManueelGesloten(true);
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
            <div className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2">
                {previewManueelGesloten && (
                    <span
                        onClick={() => {
                            localStorage.removeItem("checkinPreviewClosed");
                            setShowPreview(true);
                            setPreviewManueelGesloten(false);
                        }}
                        className="absolute -top-2 -right-2 w-3 h-3 bg-pink-500 rounded-full animate-ping cursor-pointer"
                        title="Toon preview"
                    ></span>
                )}

                <button
                    onClick={handleOpen}
                    className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:brightness-110 transition-all animate-pulse"
                >
                    Check in
                </button>
            </div>
            {locatie && showPreview && (
                <div className="fixed bottom-20 left-4 z-50 flex flex-col items-start">
                    <div
                        onClick={() => setShowPreview(false)}
                        className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-xl ring-2 ring-pink-300 dark:ring-pink-500 text-left relative max-w-[80vw] cursor-pointer"
                    >
                        {/* Sluit-kruisje */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleClosePreview();
                            }}
                            className="absolute -top-1 right-1 text-gray-400 hover:text-gray-700 dark:hover:text-white text-xl leading-none"
                            aria-label="Sluiten"
                        >
                            &times;
                        </button>

                        <h2 className="text-lg font-bold text-gray-800 dark:text-white">
                            {locatie.name}
                        </h2>

                        {/* Pijltje */}
                        <div className="absolute bottom-[-8px] left-6 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white dark:border-t-gray-800"></div>
                    </div>
                </div>
            )}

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
