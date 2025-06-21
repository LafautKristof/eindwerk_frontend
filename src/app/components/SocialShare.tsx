import { MouseEvent } from "react";
import { toast } from "react-toastify";
import { FaFacebook, FaWhatsapp, FaInstagram, FaTwitter } from "react-icons/fa";
import Image from "next/image";

interface SocialShareProps {
    photoFile?: File;
    shareText: string;
    shareUrl: string;
}

export function SocialShare({
    photoFile,
    shareText,
    shareUrl,
}: SocialShareProps) {
    const canUseWebShare = "share" in navigator;

    const shareViaWebAPI = async () => {
        if (!canUseWebShare || !photoFile) return;
        try {
            await (navigator as any).share({
                title: shareText,
                text: shareText,
                url: shareUrl,
                files: [photoFile],
            });
        } catch {
            toast.error("Delen mislukt of geannuleerd.");
        }
    };

    const handleClick = async (e: React.MouseEvent, url: string) => {
        e.preventDefault();

        if (canUseWebShare && photoFile) {
            try {
                await shareViaWebAPI();
            } catch {
                toast.error("Web share mislukt.");
            }
        } else {
            window.open(url, "_blank");
        }
    };
    return (
        <div className="flex flex-col items-center justify-center mt-8 space-y-6">
            <p className="text-lg font-semibold text-center">
                Deel je check-in met vrienden!
            </p>

            <div className="flex flex-wrap justify-center gap-4">
                <button
                    onClick={(e) =>
                        handleClick(
                            e,
                            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                                shareUrl
                            )}`
                        )
                    }
                    className="btn flex items-center space-x-2"
                >
                    <div className="bg-white rounded-2xl p-2">
                        <Image
                            src="/500px-Facebook_f_logo_(2019).svg.png" // jouw lokale afbeelding of externe URL
                            alt="Facebook logo"
                            width={60}
                            height={60}
                            className="rounded" // optioneel voor styling
                        />
                    </div>
                </button>

                <button
                    onClick={(e) =>
                        handleClick(
                            e,
                            `https://wa.me?text=${encodeURIComponent(
                                shareText + " " + shareUrl
                            )}`
                        )
                    }
                    className="btn flex items-center space-x-2"
                >
                    <div className="bg-white rounded-2xl p-2">
                        <Image
                            src="/WhatsApp_Logo_green.svg" // jouw lokale afbeelding of externe URL
                            alt="Whatsapp logo"
                            width={60}
                            height={60}
                            className="rounded" // optioneel voor styling
                        />
                    </div>
                </button>

                <button
                    onClick={(e) =>
                        handleClick(
                            e,
                            `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                                shareText + " " + shareUrl
                            )}`
                        )
                    }
                    className="btn flex items-center space-x-2"
                >
                    {" "}
                    <div className="bg-white rounded-2xl p-2">
                        <Image
                            src="/X_logo_2023.svg" // jouw lokale afbeelding of externe URL
                            alt="X logo"
                            width={60}
                            height={60}
                            className="rounded" // optioneel voor styling
                        />
                    </div>
                </button>

                <button
                    onClick={() =>
                        navigator.clipboard
                            .writeText(shareUrl)
                            .then(() =>
                                toast.info(
                                    "Link gekopieerd, plak in Instagram."
                                )
                            )
                            .catch(() => toast.error("Kon niet kopiëren."))
                    }
                    className="btn flex items-center space-x-2"
                >
                    <div className="bg-white rounded-2xl p-2">
                        <Image
                            src="/500px-Instagram_logo_2022.svg.png" // jouw lokale afbeelding of externe URL
                            alt="Instagram logo"
                            width={60}
                            height={60}
                            className="rounded bg-white " // optioneel voor styling
                        />
                    </div>
                </button>
            </div>
        </div>
    );
}
