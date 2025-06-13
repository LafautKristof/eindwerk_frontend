"use client";
import React, { useState, ChangeEvent, FormEvent, use } from "react";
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

import type { User } from "@/app/type";
import { useFormStatus } from "react-dom";
import LoaderComponent from "../LoaderComponent";
interface Props {
    userPicture: User[];
}
const ChangePicture = () => {
    const { user } = useUser();
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    function handleAvatarChange(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] ?? null;
        setAvatarFile(file);
        if (file) {
            const url = URL.createObjectURL(file);
            setAvatarPreview(url);
        }
    }
    const { pending } = useFormStatus();
    const imageUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/storage/${user?.path_image_profile}`;
    return (
        <form action={changePicture} className="space-y-4">
            <div className="flex items-center space-x-4">
                <Avatar className="w-24 h-24">
                    {avatarPreview ? (
                        <AvatarImage src={avatarPreview} alt="Avatar Preview" />
                    ) : (
                        <AvatarImage src={imageUrl} alt="Avatar Preview" />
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
                        name="path_image_profile"
                        onChange={handleAvatarChange}
                        disabled={pending}
                    />
                </div>
            </div>
            {pending ? <LoaderComponent /> : <Button>Sla foto op</Button>}
        </form>
    );
};
export default ChangePicture;
