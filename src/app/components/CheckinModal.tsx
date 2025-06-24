// app/components/CheckinModal.tsx
import { useState, useRef, useEffect, FormEvent } from "react";
import { toast } from "react-toastify";
import { Modal } from "./Modal";
import {
    MdCameraswitch,
    MdBlurOn,
    MdAutorenew,
    MdDriveFolderUpload,
} from "react-icons/md";
import { IoStar, IoStarOutline } from "react-icons/io5";
import { useUser } from "../context/UserContext";
import { SocialShare } from "./SocialShare";
import MobileEditor from "./MobileEditor";
import StarRating from "./StarRating";
import Image from "next/image";

interface CheckinModalProps {
    locatie: { id: number; name: string };
    onClose: () => void;
    onCheckin: () => void;
}

export function CheckinModal({
    locatie,
    onClose,
    onCheckin,
}: CheckinModalProps) {
    const { user } = useUser();
    const firstName = user?.first_name ?? "";
    const lastName = user?.last_name ?? "";

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [stream, setStream] = useState<MediaStream | null>(null);
    const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
    const [comment, setComment] = useState("");
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [showFallback, setShowFallback] = useState(false);
    const [cameraFacing, setCameraFacing] = useState<"environment" | "user">(
        "environment"
    );

    const [step, setStep] = useState(1);

    useEffect(() => {
        stream?.getTracks().forEach((t) => t.stop());
        setStream(null);
        if (step !== 1 || photoBlob) {
            stream?.getTracks().forEach((t) => t.stop());
            setStream(null);
            return;
        }
        const supportsCamera = !!navigator.mediaDevices?.getUserMedia;
        if (supportsCamera) {
            navigator.mediaDevices
                .getUserMedia({ video: { facingMode: cameraFacing } })
                .then((s) => {
                    setStream(s);
                    if (videoRef.current) videoRef.current.srcObject = s;
                })
                .catch(() => {
                    toast.info(
                        "Live-camera niet beschikbaar; upload een foto."
                    );
                    setShowFallback(true);
                });
        } else {
            toast.info("Live-camera niet ondersteund; upload een foto.");
            setShowFallback(true);
        }
        return () => stream?.getTracks().forEach((t) => t.stop());
    }, [cameraFacing, step, photoBlob]);

    const capture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext("2d");
            if (ctx) ctx.drawImage(video, 0, 0);
            canvas.toBlob((b) => {
                if (b) {
                    setPhotoBlob(b);
                } else {
                    console.error("⚠️ Kon geen foto maken.");
                }
            }, "image/jpeg");
        }
    };

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) setPhotoBlob(file);
    };

    useEffect(() => {
        if (photoBlob && fileInputRef.current) {
            const file =
                photoBlob instanceof File
                    ? photoBlob
                    : new File([photoBlob], "photo.jpg", {
                          type: "image/jpeg",
                      });
            const dt = new DataTransfer();
            dt.items.add(file);
            fileInputRef.current.files = dt.files;
        }
    }, [photoBlob]);

    const canNextPhoto = !!photoBlob && photoBlob.size > 1000;
    const canNextComment = comment.trim() !== "";
    const canNextRating = rating > 0;

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (step !== 3 || !canNextRating) return;
        const formData = new FormData(e.currentTarget);
        formData.set("location_id", String(locatie.id));
        formData.set("comment", comment);
        formData.set("rating", String(rating));
        if (photoBlob) {
            const file =
                photoBlob instanceof File
                    ? photoBlob
                    : new File([photoBlob], "photo.jpg", {
                          type: "image/jpeg",
                      });
            formData.set("photo", file);
        }

        try {
            const res = await fetch("/api/checkin", {
                method: "POST",
                body: formData,
            });
            if (!res.ok) throw new Error("Netwerkfout");
            setStep(4);
            onCheckin();
        } catch {
            toast.error("Er is iets misgegaan bij het versturen.");
        }
    };

    const shareText = `Check-in bij ${locatie.name} door ${firstName} ${lastName}: ${comment}`;
    const shareUrl =
        typeof window !== "undefined"
            ? window.location.href
            : `https://example.com/locatie/${locatie.id}`;

    return (
        <Modal onClose={onClose}>
            <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                        ref={fileInputRef}
                        type="file"
                        name="photo"
                        accept="image/*"
                        hidden
                        onChange={onFileChange}
                    />

                    {step === 1 && (
                        <div className="fixed inset-0 z-50 bg-black flex flex-col justify-center items-center">
                            <div className="absolute top-4 landscape:top-1 left-0 right-0 flex justify-center z-50">
                                <div className="bg-white/80 dark:bg-gray-800/80 px-4 py-2 rounded-full shadow backdrop-blur-sm">
                                    <h1 className="text-sm font-medium text-gray-800 dark:text-gray-100">
                                        Check-in bij {locatie.name}
                                    </h1>
                                </div>
                            </div>
                            <div className="absolute top-4 left-4 flex flex-col gap-2 z-50">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setCameraFacing((prev) =>
                                            prev === "user"
                                                ? "environment"
                                                : "user"
                                        )
                                    }
                                    className="bg-white/80 dark:bg-gray-800/80 text-black dark:text-white p-2 rounded-full shadow-lg"
                                    aria-label="Wissel camera"
                                >
                                    <MdCameraswitch size={24} />
                                </button>

                                {photoBlob && (
                                    <button
                                        onClick={() => setPhotoBlob(null)}
                                        className="bg-white/80 dark:bg-gray-800/80 text-black dark:text-white py-1 px-3 rounded-full text-sm shadow-lg"
                                    >
                                        <MdAutorenew size={24} />
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={() =>
                                        fileInputRef.current?.click()
                                    }
                                    className="bg-white/80 dark:bg-gray-800/80 text-black dark:text-white py-1 px-3 rounded-full text-sm shadow-lg"
                                >
                                    <MdDriveFolderUpload size={24} />
                                </button>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="absolute top-4 right-4 text-white dark:text-gray-200 text-3xl font-bold z-50"
                                aria-label="Sluiten"
                            >
                                &times;
                            </button>

                            <div className="relative w-full h-full">
                                {photoBlob ? (
                                    <img
                                        src={URL.createObjectURL(photoBlob)}
                                        alt="Preview"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <video
                                        ref={videoRef}
                                        autoPlay
                                        playsInline
                                        muted
                                        className="w-full h-full object-cover"
                                    />
                                )}
                                {!photoBlob && (
                                    <button
                                        type="button"
                                        onClick={capture}
                                        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white/80 dark:bg-gray-800/80 text-black dark:text-white p-4 rounded-full shadow-lg border-4 border-white dark:border-gray-900 z-10"
                                    >
                                        <MdBlurOn size={28} />
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (!canNextPhoto) {
                                            toast.warn(
                                                "Je moet eerst een foto nemen of uploaden."
                                            );
                                            return;
                                        }
                                        setStep(2);
                                    }}
                                    disabled={!canNextPhoto}
                                    className="absolute bottom-4 right-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white py-2 px-6 rounded-full font-semibold shadow disabled:opacity-40 transition z-10"
                                >
                                    Verder
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="p-6 space-y-6">
                            <div className="absolute top-0 inset-x-0 text-center py-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md z-50">
                                <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                                    Check-in bij {locatie.name}
                                </h1>
                            </div>
                            <h2 className="text-2xl font-bold text-center">
                                Schrijf je review
                            </h2>

                            <MobileEditor
                                content={comment}
                                setContent={setComment}
                            />

                            <div className="flex justify-between">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white py-2 px-4 rounded-full font-medium shadow hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                                >
                                    Terug
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStep(3)}
                                    disabled={!canNextComment}
                                    className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white py-2 px-6 rounded-full font-semibold shadow disabled:opacity-40 transition"
                                >
                                    Verder
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="flex flex-col justify-center items-center min-h-screen px-4 py-10 space-y-10 bg-white dark:bg-gray-900">
                            <div className="absolute top-0 inset-x-0 text-center py-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md z-50">
                                <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                                    Check-in bij {locatie.name}
                                </h1>
                            </div>
                            <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white">
                                Geef je beoordeling
                            </h2>

                            <div className="flex justify-center gap-4">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        onMouseEnter={() =>
                                            setHoverRating(star)
                                        }
                                        onMouseLeave={() => setHoverRating(0)}
                                        className="transition-transform transform hover:scale-110 focus:outline-none"
                                        aria-label={`${star} ster${
                                            star > 1 ? "ren" : ""
                                        }`}
                                    >
                                        {star <= (hoverRating || rating) ? (
                                            <IoStar
                                                size={44}
                                                className="text-yellow-400"
                                            />
                                        ) : (
                                            <IoStarOutline
                                                size={44}
                                                className="text-gray-400 dark:text-gray-600"
                                            />
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="flex justify-between w-full max-w-md px-4">
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white py-2 px-5 rounded-full font-medium shadow hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                                >
                                    Terug
                                </button>
                                <button
                                    type="submit"
                                    disabled={!canNextRating}
                                    className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white py-2 px-6 rounded-full font-semibold shadow disabled:opacity-40 transition"
                                >
                                    Bevestigen
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <>
                            <div className="relative w-full">
                                <div className="flex flex-col items-center justify-center text-center px-6 py-8 space-y-4 bg-green-50 dark:bg-green-900 rounded-b-2xl shadow-md">
                                    <h2 className="text-2xl font-bold text-green-700 dark:text-green-300">
                                        ✅ Succesvol ingecheckt!
                                    </h2>
                                    <p className="text-green-800 dark:text-green-200 text-base max-w-md">
                                        Bedankt voor je check-in. Je review,
                                        foto en rating zijn opgeslagen en
                                        zichtbaar voor andere gebruikers.
                                    </p>
                                </div>

                                <div
                                    className="
                                    w-full flex justify-center
                                    fixed bottom-4
                                    landscape:absolute landscape:bottom-[-16px]
    "
                                >
                                    <button
                                        onClick={onClose}
                                        className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white py-2 px-6 rounded-full font-semibold shadow disabled:opacity-40 transition"
                                    >
                                        Sluiten
                                    </button>
                                </div>
                            </div>

                            <SocialShare
                                photoFile={
                                    photoBlob instanceof File
                                        ? photoBlob
                                        : undefined
                                }
                                shareText={shareText}
                                shareUrl={shareUrl}
                            />
                            <div className="px-6 py-4 mt-6 space-y-4 text-sm text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-800 rounded-xl shadow">
                                <div className="flex justify-between">
                                    {" "}
                                    <div>{locatie.name}</div>
                                    <div>
                                        <StarRating rating={rating} />
                                    </div>
                                </div>

                                <div>
                                    <div
                                        className="mt-1 prose prose-sm dark:prose-invert max-w-none"
                                        dangerouslySetInnerHTML={{
                                            __html: comment,
                                        }}
                                    />
                                </div>

                                {photoBlob && (
                                    <div>
                                        <Image
                                            src={URL.createObjectURL(photoBlob)}
                                            alt="Check-in"
                                            className="mt-2 rounded-lg max-w-xs mx-auto"
                                            width={150}
                                            height={150}
                                        />
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </form>

                <canvas ref={canvasRef} className="hidden" />
            </div>
        </Modal>
    );
}
