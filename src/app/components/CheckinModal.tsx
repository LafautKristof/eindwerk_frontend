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
    const [showFallback, setShowFallback] = useState(false);

    // Bij mount: controleer meteen of we de camera mogen gebruiken
    useEffect(() => {
        // 1) Safely check of getUserMedia() überhaupt bestaat
        const supportsGetUserMedia =
            typeof navigator !== "undefined" &&
            !!navigator.mediaDevices &&
            typeof navigator.mediaDevices.getUserMedia === "function";

        // 2) We willen alleen live-camera opstarten als we WÉT dat de browser het ondersteunt
        if (supportsGetUserMedia && window.isSecureContext) {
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
                    toast.info(
                        "Live-camera niet beschikbaar, u kunt een foto uploaden."
                    );
                    setShowFallback(true);
                });
        } else {
            // óf er is geen getUserMedia-API, óf we zijn niet in HTTPS → fallback
            toast.info(
                "Gebruik van live-camera niet ondersteund, u kunt een foto uploaden."
            );
            setShowFallback(true);
        }

        // Cleanup: stop de tracks wanneer de modal sluit
        return () => {
            stream?.getTracks().forEach((t) => t.stop());
        };
    }, []);

    // Functie om een foto te “capturen” vanuit <video>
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

    // Als je de file-input verandert (fallback), zet je photoBlob direct op het File-object
    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPhotoBlob(file);
        }
    };

    // Form validatie: alle drie de velden verplicht
    const isFormValid = !!photoBlob && comment.trim() !== "" && rating > 0;

    // native form-submit mag alleen als isFormValid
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

                {/* Als er nog geen foto is, toon óf de live‐camera óf de fallback input */}
                {!photoBlob ? (
                    <>
                        {showFallback ? (
                            // **FALLBACK**: laat gebruiker foto uploaden via file‐input
                            <div>
                                <label
                                    htmlFor="photoInput"
                                    className="block w-full border-2 border-dashed border-gray-300 rounded p-8 text-center cursor-pointer hover:border-gray-400"
                                >
                                    📁 Upload een foto
                                    <input
                                        type="file"
                                        id="photoInput"
                                        name="photo"
                                        accept="image/*"
                                        required
                                        className="hidden"
                                        capture="environment"
                                        onChange={onFileChange}
                                    />
                                </label>
                                <p className="text-xs text-gray-500 mt-2">
                                    (Gebruik de camera of kies een foto uit de
                                    galerij.)
                                </p>
                            </div>
                        ) : (
                            // **LIVE‐CAMERA**: Desktop of mobiele browser met getUserMedia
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
                    // Zodra photoBlob bestaat, tonen we de preview + verborgen file‐input én “Opnieuw” knop
                    <>
                        <img
                            src={URL.createObjectURL(photoBlob)}
                            alt="Preview"
                            className="w-full rounded shadow"
                        />

                        {/* verborgen file-input die we vullen met de Blob of File */}
                        <input
                            type="file"
                            name="photo"
                            accept="image/*"
                            required
                            hidden
                            ref={(el) => {
                                if (el && photoBlob) {
                                    // photoBlob kan al een File zijn (fallback) óf een Blob (live capture)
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

                        {/* Op desktop kun je opnieuw een live‐camera‐foto nemen */}
                        {!showFallback && (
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
