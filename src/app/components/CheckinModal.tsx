import { useState, useRef, useEffect, FormEvent } from "react";
import { toast } from "react-toastify";
import { Modal } from "./Modal";
import { MdCameraswitch, MdBlurOn } from "react-icons/md";
import { IoStar, IoStarOutline } from "react-icons/io5";
import { useUser } from "../context/UserContext";
import { SocialShare } from "./SocialShare";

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

    // Steps: 1=photo,2=comment,3=rating,4=success
    const [step, setStep] = useState(1);

    useEffect(() => {
        if (step !== 1) {
            stream?.getTracks().forEach((t) => t.stop());
            setStream(null);
            return;
        }
        const supportsCamera =
            !!navigator.mediaDevices?.getUserMedia && window.isSecureContext;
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
    }, [cameraFacing, step]);

    const capture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext("2d");
            if (ctx) ctx.drawImage(video, 0, 0);
            canvas.toBlob((b) => b && setPhotoBlob(b), "image/jpeg");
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

    const canNextPhoto = !!photoBlob;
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
            <div className="bg-(--mos_green)/150 p-6 rounded-lg shadow-lg max-w-md mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                        ref={fileInputRef}
                        type="file"
                        name="photo"
                        accept="image/*"
                        hidden
                    />

                    {step === 1 && (
                        <>
                            <h2 className="text-xl font-semibold text-center">
                                Maak of upload een foto
                            </h2>
                            {!photoBlob ? (
                                showFallback ? (
                                    <label className="block border-2 border-dashed rounded p-8 text-center cursor-pointer">
                                        📁 Upload foto
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={onFileChange}
                                            className="hidden"
                                        />
                                    </label>
                                ) : (
                                    <div className="relative">
                                        <video
                                            ref={videoRef}
                                            autoPlay
                                            playsInline
                                            className="w-full h-96 object-cover rounded"
                                        />
                                        <button
                                            type="button"
                                            onClick={capture}
                                            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-(--rust) text-white p-3 rounded-full shadow-lg"
                                        >
                                            <MdBlurOn size={24} />
                                        </button>
                                    </div>
                                )
                            ) : (
                                <img
                                    src={URL.createObjectURL(photoBlob)}
                                    alt="Preview"
                                    className="w-full h-96 object-cover rounded"
                                />
                            )}
                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    disabled={!canNextPhoto}
                                    className="btn btn-primary disabled:opacity-50"
                                >
                                    Verder
                                </button>
                            </div>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <h2 className="text-xl font-semibold text-center">
                                Commentaar
                            </h2>
                            <textarea
                                name="comment"
                                rows={4}
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                className="w-full border rounded p-2"
                                placeholder="Schrijf je commentaar…"
                                required
                            />
                            <div className="flex justify-between">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="btn"
                                >
                                    Terug
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStep(3)}
                                    disabled={!canNextComment}
                                    className="btn btn-primary disabled:opacity-50"
                                >
                                    Verder
                                </button>
                            </div>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <h2 className="text-xl font-semibold text-center">
                                Beoordeling
                            </h2>
                            <div className="flex justify-center space-x-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        onMouseEnter={() =>
                                            setHoverRating(star)
                                        }
                                        onMouseLeave={() => setHoverRating(0)}
                                    >
                                        {star <= (hoverRating || rating) ? (
                                            <IoStar size={32} />
                                        ) : (
                                            <IoStarOutline size={32} />
                                        )}
                                    </button>
                                ))}
                            </div>
                            <div className="flex justify-between	mt-4">
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="btn"
                                >
                                    Terug
                                </button>
                                <button
                                    type="submit"
                                    disabled={!canNextRating}
                                    className="btn btn-primary disabled:opacity-50"
                                >
                                    Bevestigen
                                </button>
                            </div>
                        </>
                    )}

                    {step === 4 && (
                        <>
                            <h2 className="text-xl font-semibold text-center text-green-600">
                                Succes!
                            </h2>
                            <p className="text-center">
                                Je check-in is succesvol ingediend.
                            </p>
                            <SocialShare
                                photoFile={
                                    photoBlob instanceof File
                                        ? photoBlob
                                        : undefined
                                }
                                shareText={shareText}
                                shareUrl={shareUrl}
                            />
                            <div className="flex justify-center mt-2">
                                <button onClick={onClose} className="btn">
                                    Sluit
                                </button>
                            </div>
                        </>
                    )}
                </form>
                <canvas ref={canvasRef} className="hidden" />
            </div>
        </Modal>
    );
}
