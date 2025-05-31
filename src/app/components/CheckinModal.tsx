"use client";
import { useState, useRef, useEffect, FormEvent } from "react";
import { toast } from "react-toastify";
import { Modal } from "./Modal";

interface CheckinModalProps {
    locatie: { id: number; name: string };
    onClose: () => void;
}

export function CheckinModal({ locatie, onClose }: CheckinModalProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const [stream, setStream] = useState<MediaStream | null>(null);
    const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
    const [comment, setComment] = useState("");
    const [rating, setRating] = useState(0);
    const [useFallback, setUseFallback] = useState(false);

    // Bij mount: controleer of getUserMedia wél werkt
    useEffect(() => {
        // 1) Alleen proberen als Secure Context (HTTPS)
        if (
            typeof navigator !== "undefined" &&
            navigator.mediaDevices?.getUserMedia &&
            window.isSecureContext
        ) {
            navigator.mediaDevices
                .getUserMedia({ video: { facingMode: "environment" } })
                .then((s) => {
                    setStream(s);
                    if (videoRef.current) {
                        videoRef.current.srcObject = s;
                    }
                })
                .catch((err) => {
                    console.warn("getUserMedia failed:", err);
                    toast.error("Camera niet beschikbaar (fallback gebruikt)");
                    setUseFallback(true);
                });
        } else {
            // Weet zeker dat fallback actief is als geen HTTPS of geen getUserMedia
            toast.info(
                "Gebruik van camera is niet beschikbaar in deze browser. Je kunt een foto uploaden."
            );
            setUseFallback(true);
        }

        return () => {
            stream?.getTracks().forEach((t) => t.stop());
        };
    }, []);

    // Foto maken vanuit video-tag
    const capture = () => {
        if (!videoRef.current || !canvasRef.current) return;
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(video, 0, 0);
        canvas.toBlob((b) => b && setPhotoBlob(b), "image/jpeg");
    };

    // Fallback: file input change handler
    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setPhotoBlob(file);
    };

    const isFormValid = !!photoBlob && comment.trim() !== "" && rating > 0;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        if (!isFormValid) {
            e.preventDefault();
        }
    };

    return (
        <Modal onClose={onClose}>
            <form
                onSubmit={handleSubmit}
                action="/api/checkin"
                method="post"
                encType="multipart/form-data"
                className="space-y-4"
            >
                <input type="hidden" name="location_id" value={locatie.id} />

                <h2 className="text-xl font-semibold">
                    Check-in bij {locatie.name}
                </h2>

                {!photoBlob ? (
                    <>
                        {useFallback ? (
                            // Fallback voor mobile: laat gebruiker camera of galerie kiezen
                            <input
                                type="file"
                                name="photo"
                                accept="image/*"
                                capture="environment"
                                required
                                className="block w-full"
                                onChange={onFileChange}
                            />
                        ) : (
                            // Standaard desktop-lifecycle met live-preview
                            <>
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    className="w-full rounded shadow"
                                />
                                <button
                                    type="button"
                                    onClick={capture}
                                    className="btn w-full mt-2"
                                >
                                    📸 Neem foto
                                </button>
                            </>
                        )}
                    </>
                ) : (
                    <>
                        {/* Preview + hidden file-input voor native form-submit */}
                        <img
                            src={URL.createObjectURL(photoBlob)}
                            alt="Preview"
                            className="w-full rounded shadow"
                        />
                        <input
                            type="file"
                            name="photo"
                            accept="image/*"
                            required
                            hidden
                            ref={(el) => {
                                if (el && photoBlob) {
                                    // photoBlob kan een Blob of File zijn
                                    const file =
                                        photoBlob instanceof File
                                            ? photoBlob
                                            : new File(
                                                  [photoBlob],
                                                  "photo.jpg",
                                                  { type: "image/jpeg" }
                                              );
                                    const dt = new DataTransfer();
                                    dt.items.add(file);
                                    el.files = dt.files;
                                }
                            }}
                        />
                        {!useFallback && (
                            <button
                                type="button"
                                onClick={() => setPhotoBlob(null)}
                                className="btn w-full mt-2"
                            >
                                🔄 Opnieuw
                            </button>
                        )}
                    </>
                )}

                <textarea
                    name="comment"
                    rows={3}
                    placeholder="Commentaar…"
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full border rounded p-2"
                />

                <select
                    name="rating"
                    required
                    value={rating}
                    onChange={(e) => setRating(+e.target.value)}
                    className="w-full border rounded p-2"
                >
                    <option value="">— Rating —</option>
                    {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                            {n} sterren
                        </option>
                    ))}
                </select>

                <div className="flex space-x-2">
                    <button
                        type="submit"
                        disabled={!isFormValid}
                        className="flex-1 btn btn-primary disabled:opacity-50"
                    >
                        Bevestigen
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 btn"
                    >
                        Annuleren
                    </button>
                </div>

                <canvas ref={canvasRef} className="hidden" />
            </form>
        </Modal>
    );
}
