//app/components/LoginRegister/RegisterForm.tsx
"use client";
import { useState } from "react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Label } from "@/app/components/ui/label";
import { Card, CardContent } from "@/app/components/ui/card";
import { registerUser } from "@/app/actions/registerUser";
import { Category } from "@/app/type";
import MobileEditor from "../MobileEditor";

interface Props {
    categories: Category[];
}
export default function RegisterForm({ categories }: Props) {
    const [step, setStep] = useState(1);
    const totalSteps = 6;
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState<{
        email: string;
        username: string;
        password: string;
        password_confirmation: string;
        favorites: number[];
        path_image_profile: File | null;
        bio: string;
    }>({
        email: "",
        username: "",
        password: "",
        password_confirmation: "",
        favorites: [],
        path_image_profile: null,
        bio: "",
    });
    const handleNext = async () => {
        const newErrors: Record<string, string> = {};

        if (step === 1) {
            if (!formData.username.trim())
                newErrors.username = "Gebruikersnaam is verplicht";
        }

        if (step === 2) {
            if (!formData.email.trim()) {
                newErrors.email = "Email is verplicht";
            } else if (!isValidEmail(formData.email)) {
                newErrors.email = "Voer een geldig e-mailadres in";
            }
            if (!formData.password.trim())
                newErrors.password = "Wachtwoord is verplicht";
            if (formData.password !== formData.password_confirmation) {
                newErrors.password_confirmation =
                    "Wachtwoorden komen niet overeen";
            }
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);

            return;
        }

        setErrors({});
        if (step < 5) {
            setStep(step + 1);
        } else if (step === 5) {
            await handleSubmit();
        }
    };

    const toggleFavorite = (id: number) => {
        setFormData((prev) => ({
            ...prev,
            favorites: prev.favorites.includes(id)
                ? prev.favorites.filter((fid) => fid !== id)
                : [...prev.favorites, id],
        }));
    };
    const isValidEmail = (email: string): boolean => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;

        if (files && files[0]) {
            const file = files[0];
            console.log("Bestand geselecteerd:", file);
            setFormData((prev) => ({ ...prev, path_image_profile: file }));
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async () => {
        try {
            const fd = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
                if (key === "favorites" && Array.isArray(value)) {
                    value.forEach((id) => fd.append("favorites[]", String(id)));
                } else if (
                    key === "path_image_profile" &&
                    value instanceof File
                ) {
                    fd.append(key, value);
                } else if (typeof value === "string") {
                    fd.append(key, value);
                }
            });
            const backendErrors = await registerUser(fd);

            if (Object.keys(backendErrors).length > 0) {
                setErrors(backendErrors);
                return;
            }
            setErrors({});
            setSubmitted(true);
            setStep(6);
        } catch (error) {
            console.log(error);
        }
    };

    const handleBack = () => {
        if (step > 1 && step < 6) setStep(step - 1);
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-gray-900">
            <Card className="w-full max-w-md p-6 shadow-lg rounded-2xl border border-pink-500 dark:border-blue-400">
                {" "}
                <h2 className="text-2xl text-center font-bold">Registreer</h2>
                <div className="relative h-4 w-full overflow-hidden rounded-full bg-muted">
                    <div
                        className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transition-all duration-300"
                        style={{ width: `${(step / totalSteps) * 100}%` }}
                    />
                </div>
                <CardContent className="space-y-2">
                    {step === 6 && submitted ? (
                        <div className="text-center py-6">
                            <h3 className="text-xl font-semibold text-green-600">
                                ✅ Registratie gelukt!
                            </h3>
                            <p className="text-gray-700 dark:text-gray-300 mt-2">
                                Er is een bevestigingsmail verzonden naar{" "}
                                <strong>{formData.email}</strong>.<br />
                                Controleer je inbox en bevestig je account om in
                                te loggen.
                            </p>
                            <Button
                                onClick={() => setStep(7)}
                                variant="outline"
                                className="mt-4"
                            >
                                Geen mail ontvangen? Verstuur opnieuw
                            </Button>
                        </div>
                    ) : (
                        <>
                            {step === 1 && (
                                <>
                                    <h2 className="text-xl font-bold">
                                        Stap 1: Persoonsgegevens
                                    </h2>

                                    <Label className="block mb-1 text-lg font-medium text-gray-700 dark:text-white">
                                        Gebruikersnaam
                                    </Label>
                                    <Input
                                        className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
                                        value={formData.username}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                username: e.target.value,
                                            })
                                        }
                                    />
                                    {errors.username && (
                                        <p className="text-sm text-red-600">
                                            {errors.username}
                                        </p>
                                    )}
                                    <Label className="block mb-1 text-lg font-medium text-gray-700 dark:text-white">
                                        Profielfoto (optioneel)
                                    </Label>
                                    <Input
                                        className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                    />
                                    {previewUrl && (
                                        <div className="mt-2">
                                            <img
                                                src={previewUrl}
                                                alt="Preview profielfoto"
                                                className="w-24 h-24 rounded-full object-cover border"
                                            />
                                        </div>
                                    )}
                                </>
                            )}

                            {step === 2 && (
                                <>
                                    <h2 className="text-xl font-bold">
                                        Stap 2: Account
                                    </h2>
                                    <Label className="block mb-1 text-lg font-medium text-gray-700 dark:text-white">
                                        Email
                                    </Label>
                                    <Input
                                        className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                email: e.target.value,
                                            })
                                        }
                                    />
                                    {errors.email && (
                                        <p className="text-sm text-red-600">
                                            {errors.email}
                                        </p>
                                    )}
                                    <Label className="block mb-1 text-lg font-medium text-gray-700 dark:text-white">
                                        Wachtwoord
                                    </Label>
                                    <Input
                                        className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                password: e.target.value,
                                            })
                                        }
                                    />{" "}
                                    {errors.password && (
                                        <p className="text-sm text-red-600">
                                            {errors.password}
                                        </p>
                                    )}
                                    <Label className="block mb-1 text-lg font-medium text-gray-700 dark:text-white">
                                        Bevestig wachtwoord
                                    </Label>
                                    <Input
                                        className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
                                        type="password"
                                        value={formData.password_confirmation}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                password_confirmation:
                                                    e.target.value,
                                            })
                                        }
                                    />{" "}
                                    {errors.password_confirmation && (
                                        <p className="text-sm text-red-600">
                                            {errors.password_confirmation}
                                        </p>
                                    )}
                                </>
                            )}

                            {step === 3 && (
                                <>
                                    <h2 className="text-xl font-bold">
                                        Stap 3: Favorieten
                                    </h2>
                                    <div className="mt-4">
                                        <Label className="block mb-1 text-lg font-medium text-gray-700 dark:text-white">
                                            Favoriete categorieën (optioneel)
                                        </Label>
                                        <div className="grid grid-cols-2 gap-2 mt-2">
                                            {categories.map((cat) => (
                                                <Label
                                                    key={cat.id}
                                                    className="flex items-center gap-2"
                                                >
                                                    <Checkbox
                                                        checked={formData.favorites.includes(
                                                            cat.id
                                                        )}
                                                        onCheckedChange={() =>
                                                            toggleFavorite(
                                                                cat.id
                                                            )
                                                        }
                                                    />
                                                    <span className="text-lg font-medium">
                                                        {cat.name}
                                                    </span>
                                                </Label>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}

                            {step === 4 && (
                                <>
                                    <h2 className="text-xl font-bold">
                                        Stap 4: Wie ben jij?
                                    </h2>
                                    <Label className="block mb-1 text-lg font-medium text-gray-700 dark:text-white">
                                        Over jezelf / motto (optioneel)
                                    </Label>
                                    <MobileEditor
                                        content={formData.bio}
                                        setContent={(value) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                bio: value,
                                            }))
                                        }
                                    />
                                </>
                            )}
                            {step === 5 && (
                                <>
                                    <h2 className="text-xl font-bold mb-4">
                                        Stap 5: Bevestigen
                                    </h2>
                                    {Object.keys(errors).length > 0 && (
                                        <div className="mb-4">
                                            <h3 className="text-lg font-semibold text-red-600 mb-2">
                                                Foutmeldingen:
                                            </h3>
                                            <ul className="list-disc list-inside text-sm text-red-600">
                                                {Object.entries(errors).map(
                                                    ([key, value]) => (
                                                        <li key={key}>
                                                            {value}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    )}
                                    <div className="mb-3">
                                        <strong>Gebruikersnaam:</strong>
                                        <p className="text-gray-500 italic">
                                            {formData.username}
                                        </p>
                                    </div>

                                    <div className="mb-3">
                                        <strong>Email:</strong>
                                        <p className="text-gray-500 italic">
                                            {formData.email}
                                        </p>
                                    </div>

                                    <div className="mb-3">
                                        <strong>Favorieten:</strong>

                                        {formData.favorites.length > 0 && (
                                            <ul className="ml-6 mt-1">
                                                {formData.favorites.map(
                                                    (favId) => {
                                                        const cat =
                                                            categories.find(
                                                                (c) =>
                                                                    c.id ===
                                                                    favId
                                                            );
                                                        return (
                                                            <li
                                                                key={favId}
                                                                className="text-gray-500 italic text-sm ml-2"
                                                            >
                                                                {cat?.name ??
                                                                    `Categorie ${favId}`}
                                                            </li>
                                                        );
                                                    }
                                                )}
                                            </ul>
                                        )}
                                    </div>

                                    <div className="mb-3">
                                        <strong>Profielfoto:</strong>
                                        <p className="text-gray-500 italic">
                                            {previewUrl
                                                ? "Geüpload"
                                                : "Niet geüpload"}
                                        </p>
                                        {previewUrl && (
                                            <div className="mt-2">
                                                <img
                                                    src={previewUrl}
                                                    alt="Preview profielfoto"
                                                    className="w-24 h-24 rounded-full object-cover border border-gray-300"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    <div className="mb-3">
                                        <strong>Over jezelf:</strong>
                                        <div className="text-gray-500">
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: formData.bio,
                                                }}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}
                            {step === 7 && (
                                <div className="text-center py-6 space-y-4">
                                    <h3 className="text-xl font-semibold text-blue-600">
                                        Andere e-mail verzenden
                                    </h3>
                                    <p className="text-gray-700 dark:text-gray-300">
                                        Voer een ander e-mailadres in om de
                                        verificatielink opnieuw te versturen.
                                    </p>
                                    <Input
                                        type="email"
                                        placeholder="Nieuw e-mailadres"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                email: e.target.value,
                                            })
                                        }
                                    />
                                    <Button
                                        onClick={async () => {
                                            const res = await fetch(
                                                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/resend-verification`,
                                                {
                                                    method: "POST",
                                                    headers: {
                                                        "Content-Type":
                                                            "application/json",
                                                    },
                                                    body: JSON.stringify({
                                                        email: formData.email,
                                                    }),
                                                }
                                            );
                                            if (res.ok) {
                                                alert(
                                                    "Verificatiemail verzonden."
                                                );
                                                setStep(6);
                                            } else {
                                                alert("Verzenden mislukt.");
                                            }
                                        }}
                                    >
                                        Verstuur link
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        onClick={() => setStep(6)}
                                    >
                                        Terug
                                    </Button>
                                </div>
                            )}

                            <div className="flex justify-between pt-4">
                                <Button
                                    variant="outline"
                                    onClick={handleBack}
                                    disabled={step === 1}
                                >
                                    Terug
                                </Button>
                                {step < totalSteps ? (
                                    <Button onClick={handleNext}>
                                        Volgende
                                    </Button>
                                ) : (
                                    <Button onClick={handleSubmit}>
                                        Registreren
                                    </Button>
                                )}
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
