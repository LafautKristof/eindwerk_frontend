"use client";

import { useNotifications } from "@/app/context/NotificationsProvider";
import { UserRoundCheck } from "lucide-react";
import { useState } from "react";
import { useFormStatus } from "react-dom";

export default function FriendRequestPopup() {
    const { friendRequest, clearFriendRequest } = useNotifications();
    const [showModal, setShowModal] = useState(false);
    const { pending } = useFormStatus();
    if (!friendRequest) return null;

    return (
        <>
            {/* 🔴 Rood knipperend bolletje */}
            {!showModal && (
                <span
                    onClick={() => setShowModal(true)}
                    className="fixed top-20 right-24 w-3 h-3 bg-red-500 rounded-full animate-ping z-50 cursor-pointer"
                    title="Nieuw vriendschapsverzoek"
                ></span>
            )}

            {/* 📨 Modal wordt pas getoond bij klik op bolletje */}
            {showModal && (
                <div className="fixed top-14 right-6 z-50 bg-white dark:bg-gray-800 text-black dark:text-white shadow-lg rounded-xl p-4 w-80 animate-slide-in">
                    <h2 className="text-lg font-bold">
                        📨 Nieuw vriendschapsverzoek
                    </h2>
                    <p className="text-md">
                        {friendRequest.fromName} wil jou toevoegen als vriend.
                    </p>
                    <button
                        onClick={() => {
                            clearFriendRequest(); // pas nu wissen
                            setShowModal(false);
                        }}
                        className="mt-2 text-sm text-blue-500 hover:underline"
                    >
                        Sluiten
                    </button>
                    <button
                        disabled={pending}
                        className="group relative inline-flex h-12 w-28 items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 font-semibold text-white shadow-md transition-all duration-300 disabled:pointer-events-none disabled:opacity-50"
                    >
                        {pending ? (
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 15 15"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="mr-2 h-5 w-5 animate-spin text-white"
                            >
                                <path
                                    d="M1.90321 7.29677C1.90321 10.341 4.11041 12.4147 6.58893 12.8439C6.87255 12.893 7.06266 13.1627 7.01355 13.4464C6.96444 13.73 6.69471 13.9201 6.41109 13.871C3.49942 13.3668 0.86084 10.9127 0.86084 7.29677C0.860839 5.76009 1.55996 4.55245 2.37639 3.63377C2.96124 2.97568 3.63034 2.44135 4.16846 2.03202L2.53205 2.03202C2.25591 2.03202 2.03205 1.80816 2.03205 1.53202C2.03205 1.25588 2.25591 1.03202 2.53205 1.03202L5.53205 1.03202C5.80819 1.03202 6.03205 1.25588 6.03205 1.53202L6.03205 4.53202C6.03205 4.80816 5.80819 5.03202 5.53205 5.03202C5.25591 5.03202 5.03205 4.80816 5.03205 4.53202L5.03205 2.68645L5.03054 2.68759L5.03045 2.68766L5.03044 2.68767L5.03043 2.68767C4.45896 3.11868 3.76059 3.64538 3.15554 4.3262C2.44102 5.13021 1.90321 6.10154 1.90321 7.29677ZM13.0109 7.70321C13.0109 4.69115 10.8505 2.6296 8.40384 2.17029C8.12093 2.11718 7.93465 1.84479 7.98776 1.56188C8.04087 1.27898 8.31326 1.0927 8.59616 1.14581C11.4704 1.68541 14.0532 4.12605 14.0532 7.70321C14.0532 9.23988 13.3541 10.4475 12.5377 11.3662C11.9528 12.0243 11.2837 12.5586 10.7456 12.968L12.3821 12.968C12.6582 12.968 12.8821 13.1918 12.8821 13.468C12.8821 13.7441 12.6582 13.968 12.3821 13.968L9.38205 13.968C9.10591 13.968 8.88205 13.7441 8.88205 13.468L8.88205 10.468C8.88205 10.1918 9.10591 9.96796 9.38205 9.96796C9.65819 9.96796 9.88205 10.1918 9.88205 10.468L9.88205 12.3135L9.88362 12.3123C10.4551 11.8813 11.1535 11.3546 11.7585 10.6738C12.4731 9.86976 13.0109 8.89844 13.0109 7.70321Z"
                                    fill="currentColor"
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                />
                            </svg>
                        ) : (
                            <>
                                <UserRoundCheck size={30} />
                                <span className="ml-1 text-sm">
                                    Accepteer vriendschap
                                </span>
                            </>
                        )}
                    </button>
                </div>
            )}
        </>
    );
}
