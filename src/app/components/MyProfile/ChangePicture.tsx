"use client";
import React, { useState, ChangeEvent, useEffect } from "react";
import { useUser } from "@/app/context/UserContext";
import {
    Avatar,
    AvatarImage,
    AvatarFallback,
} from "@/app/components/ui/avatar";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { changePicture } from "@/app/actions/changePicture";
import LoaderComponent from "../LoaderComponent";

export default function ChangePicture() {
    const { user, setUser } = useUser();

    // bestaand
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // nieuw: houd de “officiële” avatar-URL bij
    const [currentAvatarSrc, setCurrentAvatarSrc] = useState<string | null>(
        null
    );

    // initieel vullen vanuit user.context
    useEffect(() => {
        if (user?.path_image_profile) {
            setCurrentAvatarSrc(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${user.path_image_profile}`
            );
        }
    }, [user?.path_image_profile]);

    function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
        const f = e.target.files?.[0] ?? null;
        setFile(f);
        setPreview(f ? URL.createObjectURL(f) : null);
    }

    async function onSave() {
        if (!file) return;
        setLoading(true);
        const fd = new FormData();
        fd.append("path_image_profile", file);

        try {
            const updatedUser = await changePicture(fd);
            //console.log("🔄 updatedUser from client:", updatedUser);

            // update context én fixed‐state
            setUser(updatedUser);
            setCurrentAvatarSrc(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${updatedUser.path_image_profile}`
            );

            // clear lokale selectie
            setFile(null);
            setPreview(null);
        } catch (err) {
            console.error("Upload mislukt", err);
        } finally {
            setLoading(false);
        }
    }

    const displaySrc = preview || currentAvatarSrc;

    return (
        <div className="space-y-4">
            <div className="flex items-center space-x-4">
                {loading ? (
                    <div className="w-24 h-24 bg-gray-200 animate-pulse rounded-full" />
                ) : (
                    <Avatar className="w-24 h-24">
                        {displaySrc ? (
                            <AvatarImage
                                src={displaySrc}
                                alt="Avatar Preview"
                            />
                        ) : (
                            <AvatarFallback>
                                <div className="w-full h-full bg-gray-200 animate-pulse rounded-full" />
                            </AvatarFallback>
                        )}
                    </Avatar>
                )}

                <div>
                    <Label htmlFor="avatar" className="block mb-1">
                        Profielfoto
                    </Label>
                    <Input
                        type="file"
                        id="avatar"
                        accept="image/*"
                        onChange={handleFileChange}
                        disabled={loading}
                    />
                </div>
            </div>

            {loading ? (
                <LoaderComponent />
            ) : (
                <Button onClick={onSave} disabled={!file}>
                    Sla foto op
                </Button>
            )}
        </div>
    );
}
