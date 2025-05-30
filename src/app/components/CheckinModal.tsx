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

    // Start camera zodra de modal opent
    useEffect(() => {
        navigator.mediaDevices
            .getUserMedia({ video: { facingMode: "environment" } })
            .then((s) => {
                setStream(s);
                if (videoRef.current) videoRef.current.srcObject = s;
            })
            .catch(() => toast.error("Camera niet beschikbaar"));
        return () => stream?.getTracks().forEach((t) => t.stop());
    }, []);

    // Foto maken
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

    // Validatie: alle velden moeten ingevuld zijn
    const isFormValid = !!photoBlob && comment.trim() !== "" && rating > 0;

    // Je hoeft hier geen fetch te doen; native form‐submit pakt alles op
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
                        {/* Live-camera preview */}
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            className="w-full rounded shadow"
                        />
                        <button
                            type="button"
                            onClick={capture}
                            className="btn w-full"
                        >
                            📸 Neem foto
                        </button>
                    </>
                ) : (
                    <>
                        {/* Preview en hidden file-input */}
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
                            className="hidden"
                            ref={(el) => {
                                if (el && photoBlob) {
                                    const file = new File(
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
                        <button
                            type="button"
                            onClick={() => setPhotoBlob(null)}
                            className="btn w-full"
                        >
                            🔄 Opnieuw
                        </button>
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

                {/* Canvas blijft verborgen */}
                <canvas ref={canvasRef} className="hidden" />
            </form>
        </Modal>
    );
}
