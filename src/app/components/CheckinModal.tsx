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

    // Als de browser getUserMedia ondersteunt, probeer dan live camera te starten
    const [showFallback, setShowFallback] = useState(false);

    useEffect(() => {
        const supportsCamera =
            !!navigator.mediaDevices?.getUserMedia && window.isSecureContext;

        if (supportsCamera) {
            navigator.mediaDevices
                .getUserMedia({ video: { facingMode: "environment" } })
                .then((s) => {
                    setStream(s);
                    if (videoRef.current) {
                        videoRef.current.srcObject = s;
                    }
                })
                .catch((_) => {
                    // getUserMedia mislukt (bv. geen toestemming of niet beschikbaar)
                    setShowFallback(true);
                });
        } else {
            // geen getUserMedia óf HTTP-only, dus directe fallback
            setShowFallback(true);
        }

        return () => {
            // zorg dat we de camera tracks stoppen als we weggaan
            stream?.getTracks().forEach((t) => t.stop());
        };
    }, []);

    // Foto maken vanuit de live-video (alleen als getUserMedia werkt)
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

    // Fallback: gebruiker kiest of maakt een foto met file input
    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPhotoBlob(file);
        }
    };

    const isFormValid = !!photoBlob && comment.trim() !== "" && rating > 0;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        if (!isFormValid) {
            e.preventDefault();
        }
        // Als geldig, stuurt de browser door naar /api/checkin met multipart/form-data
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
                        {showFallback ? (
                            // **FALLBACK: file-input** (zichtbaar, geen hidden)
                            <div>
                                <label
                                    htmlFor="photoInput"
                                    className="block w-full border-2 border-dashed rounded p-8 text-center text-gray-500 hover:border-gray-400 cursor-pointer"
                                >
                                    📁 Upload of maak een foto
                                    <input
                                        type="file"
                                        id="photoInput"
                                        name="photo"
                                        accept="image/*"
                                        capture="environment"
                                        required
                                        className="hidden"
                                        onChange={onFileChange}
                                    />
                                </label>
                            </div>
                        ) : (
                            // **LIVE CAMERA** (alleen als getUserMedia werkt)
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
                    // Zodra we photoBlob hebben (van live of file), tonen we preview en hidden input
                    <>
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
