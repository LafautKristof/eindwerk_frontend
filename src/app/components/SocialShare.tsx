import { MouseEvent } from "react";
import { toast } from "react-toastify";
import { FaFacebook, FaWhatsapp, FaInstagram, FaTwitter } from "react-icons/fa";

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

    const handleClick = (e: MouseEvent, url: string) => {
        shareViaWebAPI();
        window.open(url, "_blank");
    };

    return (
        <div className="flex flex-wrap justify-center gap-2 mt-4">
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
                <FaFacebook />
                <span>Facebook</span>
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
                <FaWhatsapp />
                <span>WhatsApp</span>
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
                <FaTwitter />
                <span>X</span>
            </button>

            <button
                onClick={() =>
                    navigator.clipboard
                        .writeText(shareUrl)
                        .then(() =>
                            toast.info("Link gekopieerd, plak in Instagram.")
                        )
                        .catch(() => toast.error("Kon niet kopiëren."))
                }
                className="btn flex items-center space-x-2"
            >
                <FaInstagram />
                <span>Instagram</span>
            </button>
        </div>
    );
}
