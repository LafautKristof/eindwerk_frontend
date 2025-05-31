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
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [stream, setStream] = useState<MediaStream | null>(null);
    const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
    const [comment, setComment] = useState("");
    const [rating, setRating] = useState(0);
    const [showFallback, setShowFallback] = useState(false);

    // Nieuw: facingMode‐state, default “environment” (achterkant zie camera)
    const [cameraFacing, setCameraFacing] = useState<"environment" | "user">(
        "environment"
    );

    // Elke keer als cameraFacing verandert, of bij mount, proberen we
    // de juiste camera op te starten
    useEffect(() => {
        // Stop eventueel lopende stream voordat je een nieuwe aanmaakt
        if (stream) {
            stream.getTracks().forEach((t) => t.stop());
            setStream(null);
        }

        const supportsCamera =
            !!navigator.mediaDevices?.getUserMedia && window.isSecureContext;

        // Als de browser en context camera mogen gebruiken:
        if (supportsCamera) {
            navigator.mediaDevices
                .getUserMedia({
                    video: { facingMode: cameraFacing }, // “environment” of “user”
                })
                .then((s) => {
                    setStream(s);
                    if (videoRef.current) {
                        videoRef.current.srcObject = s;
                    }
                })
                .catch(() => {
                    toast.info(
                        "Live-camera niet beschikbaar, je kunt een foto uploaden."
                    );
                    setShowFallback(true);
                });
        } else {
            toast.info("Live-camera niet ondersteund; upload een foto.");
            setShowFallback(true);
        }

        // Cleanup: stop audio/video‐tracks bij unmount of als cameraFacing verandert
        return () => {
            stream?.getTracks().forEach((t) => t.stop());
        };
    }, [cameraFacing]); // Gebruik dependency zodat bij wisselen de oude stream stopt

    // Live‐capture functie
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

    // Handler voor wanneer gebruiker een bestand kiest via fallback‐input
    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPhotoBlob(file);
        }
    };

    // Zodra photoBlob verandert, vullen we de FileList van de verborgen input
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

    const isFormValid = !!photoBlob && comment.trim() !== "" && rating > 0;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        if (!isFormValid) {
            e.preventDefault();
        }
        // bij geldige invoer: native form‐submit naar /api/checkin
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

                <h2 className="text-xl font-semibold mb-2">
                    Check-in bij {locatie.name}
                </h2>

                {/* --- Camera-selectie knoppen ------------------------------------------------------ */}
                {!photoBlob && (
                    <div className="flex space-x-2 mb-4">
                        <button
                            type="button"
                            onClick={() => setCameraFacing("environment")}
                            className={`flex-1 btn ${
                                cameraFacing === "environment"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-200 text-black"
                            }`}
                        >
                            Achterkant-camera
                        </button>
                        <button
                            type="button"
                            onClick={() => setCameraFacing("user")}
                            className={`flex-1 btn ${
                                cameraFacing === "user"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-200 text-black"
                            }`}
                        >
                            Voorkant-camera
                        </button>
                    </div>
                )}

                {!photoBlob ? (
                    <>
                        {showFallback ? (
                            /* --- FALLBACK: zichtbare button + absolute file‐input over de hele breedte ---------- */
                            <div className="relative w-full mb-4">
                                <button
                                    type="button"
                                    className="w-full border-2 border-dashed rounded p-6 text-gray-700 hover:border-gray-500 cursor-pointer"
                                >
                                    📁 Upload of maak een foto
                                </button>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    name="photo"
                                    accept="image/*"
                                    required
                                    onChange={onFileChange}
                                    className="
                    absolute top-0 left-0
                    w-full h-full 
                    opacity-0 
                    cursor-pointer
                  "
                                />
                                <p className="text-xs text-gray-500 mt-2 text-center">
                                    (Tik om camera of galerij te openen)
                                </p>
                            </div>
                        ) : (
                            /* --- LIVE CAMERA PREVIEW ------------------------------------------------------ */
                            <>
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    className="w-full rounded shadow mb-4"
                                />
                                <button
                                    type="button"
                                    onClick={capture}
                                    className="btn w-full"
                                >
                                    📸 Neem foto met{" "}
                                    {cameraFacing === "environment"
                                        ? "achterkant"
                                        : "voorkant"}
                                </button>
                            </>
                        )}
                    </>
                ) : (
                    /* --- Zodra photoBlob bestaat: Preview + verborgen file‐input ------------------------ */
                    <>
                        <img
                            src={URL.createObjectURL(photoBlob)}
                            alt="Preview"
                            className="w-full rounded shadow mb-4"
                        />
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
                                className="btn w-full mb-4"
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
                    className="w-full border rounded p-2 mb-4"
                />

                <select
                    name="rating"
                    required
                    value={rating}
                    onChange={(e) => setRating(+e.target.value)}
                    className="w-full border rounded p-2 mb-4"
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
