"use client";
import { useState } from "react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Label } from "@/app/components/ui/label";
import { Card, CardContent } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { registerUser } from "@/app/actions/registerUser";
import { Category } from "@/app/type";
import { Textarea } from "../ui/textarea";
interface Props {
    categories: Category[];
}
export default function RegisterForm({ categories }: Props) {
    const [step, setStep] = useState(1);
    const totalSteps = 5;
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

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

    const toggleFavorite = (id: number) => {
        setFormData((prev) => ({
            ...prev,
            favorites: prev.favorites.includes(id)
                ? prev.favorites.filter((fid) => fid !== id)
                : [...prev.favorites, id],
        }));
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
        const fd = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            if (key === "favorites" && Array.isArray(value)) {
                value.forEach((id) => fd.append("favorites[]", String(id))); // zet om naar string
            } else if (key === "path_image_profile" && value instanceof File) {
                fd.append(key, value);
            } else if (typeof value === "string") {
                fd.append(key, value);
            }
        });
        await registerUser(fd);
    };

    const handleNext = () => {
        if (step < totalSteps) setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };
    const getProgressColor = (step: number) => {
        if (step <= 2) return "bg-red-500";
        if (step <= 4) return "bg-yellow-500";
        return "bg-green-500";
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
            <Card className="max-w-xl mx-auto p-4 pb-6">
                <div className="relative h-4 w-full overflow-hidden rounded-full bg-muted">
                    <div
                        className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transition-all duration-300"
                        style={{ width: `${(step / totalSteps) * 100}%` }}
                    />
                </div>
                <CardContent className="space-y-2">
                    {step === 1 && (
                        <>
                            <h2 className="text-xl font-bold">
                                Stap 1: Persoonsgegevens
                            </h2>

                            <Label>Gebruikersnaam</Label>
                            <Input
                                value={formData.username}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        username: e.target.value,
                                    })
                                }
                            />
                            <Label>Profielfoto (optioneel)</Label>
                            <Input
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
                            <Label>Email</Label>
                            <Input
                                type="email"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        email: e.target.value,
                                    })
                                }
                            />
                            <Label>Wachtwoord</Label>
                            <Input
                                type="password"
                                value={formData.password}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        password: e.target.value,
                                    })
                                }
                            />
                            <Label>Bevestig wachtwoord</Label>
                            <Input
                                type="password"
                                value={formData.password_confirmation}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        password_confirmation: e.target.value,
                                    })
                                }
                            />
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <h2 className="text-xl font-bold">
                                Stap 3: Favorieten
                            </h2>
                            <div className="mt-4">
                                <Label>Favoriete categorieën (optioneel)</Label>
                                <div className="grid grid-cols-2 gap-2 mt-2">
                                    {categories.map((cat) => (
                                        <label
                                            key={cat.id}
                                            className="flex items-center gap-2"
                                        >
                                            <Checkbox
                                                checked={formData.favorites.includes(
                                                    cat.id
                                                )}
                                                onCheckedChange={() =>
                                                    toggleFavorite(cat.id)
                                                }
                                            />
                                            {cat.name}
                                        </label>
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
                            <Label>Over jezelf / motto (optioneel)</Label>
                            <Textarea
                                className="w-full p-2 border rounded-md min-h-[80px]"
                                placeholder="Schrijf iets korts over jezelf, een leuze of motto..."
                                value={formData.bio}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        bio: e.target.value,
                                    })
                                }
                            />
                        </>
                    )}
                    {step === 5 && (
                        <>
                            <h2 className="text-xl font-bold">
                                Stap : Bevestigen
                            </h2>

                            <p>
                                <strong>Gebruikersnaam:</strong>{" "}
                                {formData.username}
                            </p>
                            <p>
                                <strong>Email:</strong> {formData.email}
                            </p>
                            <p>
                                <strong>Favorieten:</strong>{" "}
                                {formData.favorites.length} geselecteerd
                            </p>
                            <p>
                                <strong>Profielfoto:</strong>{" "}
                                {previewUrl ? "Geüpload" : "Niet geüpload"}
                            </p>

                            <p>
                                <strong>Over jezelf:</strong> {formData.bio}
                            </p>
                        </>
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
                            <Button onClick={handleNext}>Volgende</Button>
                        ) : (
                            <Button onClick={handleSubmit}>Registreren</Button>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
