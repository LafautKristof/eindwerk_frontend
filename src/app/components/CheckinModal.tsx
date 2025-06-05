import { useState, useRef, useEffect, FormEvent } from "react";
import { toast } from "react-toastify";
import { Modal } from "./Modal";
import { MdCameraswitch, MdBlurOn } from "react-icons/md";
import { IoStar, IoStarOutline } from "react-icons/io5";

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
    const [hoverRating, setHoverRating] = useState(0);
    const [showFallback, setShowFallback] = useState(false);

    const [cameraFacing, setCameraFacing] = useState<"environment" | "user">(
        "environment"
    );

    useEffect(() => {
        if (photoBlob) {
            return;
        }

        if (stream) {
            stream.getTracks().forEach((t) => t.stop());
            setStream(null);
        }

        const supportsCamera =
            !!navigator.mediaDevices?.getUserMedia && window.isSecureContext;

        if (supportsCamera) {
            navigator.mediaDevices
                .getUserMedia({
                    video: { facingMode: cameraFacing },
                })
                .then((s) => {
                    setStream(s);
                    if (videoRef.current) {
                        videoRef.current.srcObject = s;
                    }
                })
                .catch(() => {
                    toast.info(
                        "Live-camera niet beschikbaar; je kunt een foto uploaden."
                    );
                    setShowFallback(true);
                });
        } else {
            toast.info("Live-camera niet ondersteund; upload een foto.");
            setShowFallback(true);
        }

        return () => {
            stream?.getTracks().forEach((t) => t.stop());
        };
    }, [cameraFacing, photoBlob]);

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

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPhotoBlob(file);
        }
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

    const isFormValid = !!photoBlob && comment.trim() !== "" && rating > 0;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        if (!isFormValid) {
            e.preventDefault();
        }
    };

    return (
        <Modal onClose={onClose}>
            <div className="bg-(--mos_green)/150 bg-opacity-100 p-6 rounded-lg shadow-lg">
                <form
                    onSubmit={handleSubmit}
                    action="/api/checkin"
                    method="post"
                    encType="multipart/form-data"
                    className="space-y-4"
                >
                    <input
                        type="hidden"
                        name="location_id"
                        value={locatie.id}
                    />

                    <h2 className="text-xl font-semibold mb-2 text-center">
                        Check-in bij {locatie.name}
                    </h2>

                    {}
                    {!photoBlob && (
                        <div className="mb-4">
                            <button
                                type="button"
                                onClick={() =>
                                    setCameraFacing((prev) =>
                                        prev === "environment"
                                            ? "user"
                                            : "environment"
                                    )
                                }
                                className={`w-full flex items-center justify-center p-3 rounded transition-colors duration-200 ${
                                    cameraFacing === "environment"
                                        ? "bg-(--rust) text-white"
                                        : " bg-(--dark_brown) text-white"
                                } hover:opacity-90`}
                            >
                                <MdCameraswitch className="text-4xl" />
                            </button>
                        </div>
                    )}

                    {!photoBlob ? (
                        <>
                            {showFallback ? (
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
                                <>
                                    <video
                                        ref={videoRef}
                                        autoPlay
                                        playsInline
                                        className="w-full rounded shadow mb-4"
                                    />
                                    <div className="flex justify-center mb-6">
                                        <button
                                            type="button"
                                            onClick={capture}
                                            className="
      absolute 
      bottom-60               
      left-1/2 
      transform -translate-x-1/2 
      bg-[var(--rust)] 
      text-white 
      p-3 
      rounded-full 
      shadow-lg 
      hover:opacity-90 
      transition-all 
      duration-200
    "
                                        >
                                            <MdBlurOn className="text-4xl " />
                                        </button>
                                    </div>
                                </>
                            )}
                        </>
                    ) : (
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
                                    className="
          absolute top-2 right-2 
          bg-white bg-opacity-75 
          p-2 
          rounded-full 
          shadow-md 
          hover:bg-opacity-100 
          transition-opacity duration-200
        "
                                >
                                    <MdBlurOn className="text-xl text-[var(--rust)]" />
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

                    <div className="flex space-x-1 mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                                className="p-1 focus:outline-none"
                            >
                                {star <= (hoverRating || rating) ? (
                                    <IoStar className="text-3xl text-yellow-400" />
                                ) : (
                                    <IoStarOutline className="text-3xl text-gray-400" />
                                )}
                            </button>
                        ))}

                        <input type="hidden" name="rating" value={rating} />
                    </div>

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
            </div>
        </Modal>
    );
}
