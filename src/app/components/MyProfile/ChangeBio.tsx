"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import { Label } from "@/app/components/ui/label";

import { changeBio } from "@/app/actions/changeBio";
import { useEffect, useState } from "react";
import { useUser } from "@/app/context/UserContext";
import dynamic from "next/dynamic";

const MobileEditor = dynamic(() => import("@/app/components/MobileEditor"), {
    ssr: false,
});

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button
            type="submit"
            disabled={pending}
            className=" mt-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:brightness-110"
        >
            {pending ? "Opslaan..." : "Bio opslaan"}
        </Button>
    );
}
const ChangeBio = () => {
    const { user, setUser } = useUser();
    const [bio, setBio] = useState("");

    useEffect(() => {
        if (user?.bio) {
            setBio(user.bio);
        }
    }, [user?.bio]);

    return (
        <form action={changeBio}>
            <input type="hidden" name="bio" value={bio} />
            <Card className="w-full sm:max-w-md h-[500px] p-6 shadow-lg border border-pink-500 dark:border-blue-400 rounded-2xl">
                <h2 className="text-2xl font-bold text-center mb-4">
                    Persoonlijke bio wijzigen
                </h2>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>

                        {/* Editor toont content en bewaart het lokaal */}
                        <MobileEditor content={bio} setContent={setBio} />
                    </div>
                    <SubmitButton />
                </CardContent>
            </Card>
        </form>
    );
};

export default ChangeBio;
