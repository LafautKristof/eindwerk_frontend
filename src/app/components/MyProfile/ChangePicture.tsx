"use client";

import React, { useState, useEffect, ChangeEvent } from "react";
import { useUser } from "@/app/context/UserContext";
import { useFormStatus } from "react-dom";
import {
    Avatar,
    AvatarImage,
    AvatarFallback,
} from "@/app/components/ui/avatar";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Card, CardContent } from "@/app/components/ui/card";
import { changePicture } from "@/app/actions/changePicture";

function SubmitButton({ disabled }: { disabled: boolean }) {
    const { pending } = useFormStatus();

    return (
        <Button
            type="submit"
            disabled={disabled || pending}
            className=" mt-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:brightness-110"
        >
            {pending ? "Bezig met uploaden…" : "Wijzig profielfoto"}
        </Button>
    );
}

export default function ChangePicture() {
    const { user, setUser } = useUser();

    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [currentAvatarSrc, setCurrentAvatarSrc] = useState<string | null>(
        null
    );

    useEffect(() => {
        if (user?.path_image_profile) {
            setCurrentAvatarSrc(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${user.path_image_profile}`
            );
        }
    }, [user?.path_image_profile]);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0] ?? null;
        setFile(f);
        setPreview(f ? URL.createObjectURL(f) : null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return;

        const fd = new FormData();
        fd.append("path_image_profile", file);

        try {
            const updatedUser = await changePicture(fd);
            setUser(updatedUser);
            setCurrentAvatarSrc(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${updatedUser.path_image_profile}`
            );
            setFile(null);
            setPreview(null);
        } catch (err) {
            console.error("Upload mislukt:", err);
        }
    };

    const displaySrc = preview || currentAvatarSrc;

    return (
        <form onSubmit={handleSubmit}>
            <Card className="w-full sm:max-w-md h-[500px] p-6 shadow-lg border border-pink-500 dark:border-blue-400 rounded-2xl">
                {/* Titel bovenaan */}
                <h2 className="text-2xl font-bold mb-4 text-center">
                    Profielfoto wijzigen
                </h2>

                {/* Inhoud verticaal gecentreerd */}
                <div className="flex flex-col justify-center items-center h-[calc(100%-2.5rem)]">
                    <CardContent className="space-y-6 w-full">
                        <div className="flex items-center space-x-4">
                            <Avatar className="w-24 h-24">
                                {displaySrc ? (
                                    <AvatarImage
                                        src={displaySrc}
                                        alt="Preview"
                                    />
                                ) : (
                                    <AvatarFallback className="bg-gray-200 dark:bg-gray-700" />
                                )}
                            </Avatar>
                            <div className="flex-1">
                                <Label htmlFor="avatar" className="mb-1 block">
                                    Nieuwe foto kiezen
                                </Label>
                                <Input
                                    id="avatar"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </div>
                        </div>

                        <SubmitButton disabled={!file} />
                    </CardContent>
                </div>
            </Card>
        </form>
    );
}
