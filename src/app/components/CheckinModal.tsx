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
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [stream, setStream] = useState<MediaStream | null>(null);
    const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
    const [comment, setComment] = useState("");
    const [rating, setRating] = useState(0);
    const [showFallback, setShowFallback] = useState(false);

    // Bij mount: probeer live-camera, anders fallback
    useEffect(() => {
        const supportsCamera =
            !!navigator.mediaDevices?.getUserMedia && window.isSecureContext;

        if (supportsCamera) {
            navigator.mediaDevices
                .getUserMedia({ video: { facingMode: "environment" } })
                .then((s) => {
                    setStream(s);
                    if (videoRef.current) videoRef.current.srcObject = s;
                })
                .catch(() => {
                    toast.info(
                        "Live-camera niet beschikbaar, upload een foto."
                    );
                    setShowFallback(true);
                });
        } else {
            toast.info("Live-camera niet ondersteund; upload een foto.");
            setShowFallback(true);
        }

        return () => {
            stream?.getTracks().forEach((track) => track.stop());
        };
    }, []);

    // Als user een file kiest via fallback-input
    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPhotoBlob(file);
        }
    };

    // Foto maken uit live-camera preview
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

    // Zodra photoBlob verandert, vullen we de FileList van de hidden input
    useEffect(() => {
        if (photoBlob && fileInputRef.current) {
            // Maak of gebruik direct een File als photoBlob nog geen File is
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

    const isFormValid = !!photoBlob && comment.trim() !== "" && rating > 0;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        if (!isFormValid) e.preventDefault();
        // Anders laat je browser de form zelf verder afhandelen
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
                            <div className="text-center">
                                {/* LABEL → INPUT, zodat klik altijd werkt */}
                                <label
                                    htmlFor="photoInput"
                                    className="block w-full border-2 border-dashed rounded p-6 text-gray-700 hover:border-gray-500 cursor-pointer"
                                >
                                    📁 Upload of maak een foto
                                </label>
                                <input
                                    // **ÉÉN** ref, geen dubbele attribuut
                                    ref={fileInputRef}
                                    id="photoInput"
                                    type="file"
                                    name="photo"
                                    accept="image/*"
                                    capture="environment"
                                    required
                                    className="hidden"
                                    onChange={onFileChange}
                                />
                                <p className="text-xs text-gray-500 mt-2">
                                    (Tik om camera of galerij te openen)
                                </p>
                            </div>
                        ) : (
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
                        <img
                            src={URL.createObjectURL(photoBlob)}
                            alt="Preview"
                            className="w-full rounded shadow"
                        />

                        {/* Hidden input alleen om FileList door te sturen */}
                        <input
                            ref={fileInputRef}
                            type="file"
                            name="photo"
                            accept="image/*"
                            required
                            hidden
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
