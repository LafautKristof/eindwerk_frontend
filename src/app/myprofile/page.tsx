"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";
import { Metadata } from "next";
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/app/components/ui/card";
import {
    Avatar,
    AvatarImage,
    AvatarFallback,
} from "@/app/components/ui/avatar";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { useUser } from "../context/UserContext";

export default function ProfilePage() {
    const { user } = useUser();
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    function handleAvatarChange(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] ?? null;
        setAvatarFile(file);
        if (file) {
            const url = URL.createObjectURL(file);
            setAvatarPreview(url);
        }
    }

    function handleProfileSubmit(e: FormEvent) {
        e.preventDefault();

        alert("Profiel bijgewerkt!");
    }

    function handlePasswordSubmit(e: FormEvent) {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            alert("Nieuw wachtwoord en bevestiging komen niet overeen.");
            return;
        }
        // TODO: stuur currentPassword & newPassword naar API
        alert("Wachtwoord gewijzigd!");
    }

    return (
        <div className="max-w-2xl mx-auto p-6 space-y-8">
            {/* Profiel bewerken */}
            <Card>
                <CardHeader>
                    <CardTitle>Mijn Profiel</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleProfileSubmit} className="space-y-4">
                        <div className="flex items-center space-x-4">
                            <Avatar className="w-24 h-24">
                                {avatarPreview ? (
                                    <AvatarImage
                                        src={avatarPreview}
                                        alt="Avatar Preview"
                                    />
                                ) : (
                                    <AvatarImage
                                        src={user?.path_image_profile}
                                        alt="Avatar Preview"
                                    />
                                )}
                            </Avatar>
                            <div>
                                <Label htmlFor="avatar" className="block mb-1">
                                    Profielfoto
                                </Label>
                                <Input
                                    type="file"
                                    id="avatar"
                                    accept="image/*"
                                    onChange={handleAvatarChange}
                                />
                            </div>
                        </div>
                        <Button type="submit">Sla profiel op</Button>
                    </form>
                </CardContent>
            </Card>

            {/* Wachtwoord wijzigen */}
            <Card>
                <CardHeader>
                    <CardTitle>Wachtwoord wijzigen</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handlePasswordSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="currentPassword">
                                Huidig wachtwoord
                            </Label>
                            <Input
                                type="password"
                                id="currentPassword"
                                value={currentPassword}
                                onChange={(e) =>
                                    setCurrentPassword(e.target.value)
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="newPassword">
                                Nieuw wachtwoord
                            </Label>
                            <Input
                                type="password"
                                id="newPassword"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">
                                Bevestig nieuw wachtwoord
                            </Label>
                            <Input
                                type="password"
                                id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                            />
                        </div>
                        <Button type="submit">Wijzig wachtwoord</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
