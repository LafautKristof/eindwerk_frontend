//app//components/MyProfile/ChangePassword.tsx
"use client";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Card, CardContent } from "@/app/components/ui/card";
import { useFormStatus } from "react-dom";
import { changePassword } from "@/app/actions/changePassword";
import LoaderComponent from "../LoaderComponent";

function SubmitButton() {
    const { pending } = useFormStatus();
    return pending ? (
        <LoaderComponent />
    ) : (
        <Button
            type="submit"
            className=" mt-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:brightness-110"
        >
            Wijzig wachtwoord
        </Button>
    );
}

const ChangePassword = () => {
    return (
        <form action={changePassword}>
            <Card className="w-full  h-[500px] p-6 shadow-lg border border-pink-500 dark:border-blue-400 rounded-2xl sm:max-w-md">
                <h2 className="text-2xl font-bold text-center mb-4">
                    Wachtwoord wijzigen
                </h2>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="currentPassword">
                            Huidig wachtwoord
                        </Label>
                        <Input
                            type="password"
                            id="currentPassword"
                            name="currentPassword"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="newPassword">Nieuw wachtwoord</Label>
                        <Input
                            type="password"
                            id="newPassword"
                            name="newPassword"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="confirmPassword">
                            Bevestig nieuw wachtwoord
                        </Label>
                        <Input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            required
                        />
                    </div>

                    <SubmitButton />
                </CardContent>
            </Card>
        </form>
    );
};

export default ChangePassword;
