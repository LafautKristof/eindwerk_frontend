import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Input } from "@/app/components/ui/input";

import { registerUser } from "@/app/actions/registerUser";
import { ChangeEvent, useState } from "react";
import { useFormStatus } from "react-dom";

const RegisterForm = () => {
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const { pending } = useFormStatus();

    const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setAvatarFile(file);
    };
    return (
        <form action={registerUser} className="space-y-4">
            <div className="space-y-1">
                <Label htmlFor="reg-email">E-mail</Label>
                <Input id="reg-email" name="email" type="email" required />
            </div>
            <div className="space-y-1">
                <Label htmlFor="reg-username">Gebruikersnaam</Label>
                <Input id="reg-username" name="username" type="text" required />
            </div>
            <div className="space-y-1">
                <Label htmlFor="reg-password">Wachtwoord</Label>
                <Input
                    id="reg-password"
                    name="password"
                    type="password"
                    required
                />
            </div>
            <div className="space-y-1">
                <Label htmlFor="reg-confirm">Bevestig wachtwoord</Label>
                <Input
                    id="reg-confirm"
                    name="password_confirmation"
                    type="password"
                    required
                />
            </div>
            <div className="space-y-1">
                <Label htmlFor="reg-confirm">Voornaam</Label>
                <Input
                    id="req-firstname"
                    name="first_name"
                    type="text"
                    required
                />
            </div>
            <div className="space-y-1">
                <Label htmlFor="reg-confirm">Achternaam</Label>
                <Input
                    id="reg-req-lastname"
                    name="last_name"
                    type="text"
                    required
                />
            </div>
            <div className="space-y-1">
                <Label htmlFor="reg-avatar">Profiel foto</Label>
                <Input
                    id="reg-avatar"
                    type="file"
                    accept="image/*"
                    name="path_image_profile"
                    onChange={handleAvatarChange}
                />
            </div>
            <Button disabled={pending} className="w-full">
                {pending ? "Even wachten…" : "Register"}
            </Button>
        </form>
    );
};
export default RegisterForm;
