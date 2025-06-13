"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";
import { Metadata } from "next";
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/app/components/ui/card";

import { useUser } from "../context/UserContext";
import ChangePicture from "../components/MyProfile/ChangePicture";
import ChangePassword from "../components/MyProfile/ChangePassword";

export default function ProfilePage() {
    const { user } = useUser();
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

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
                    <ChangePicture />
                </CardContent>
            </Card>

            {/* Wachtwoord wijzigen */}
            <Card>
                <CardHeader>
                    <CardTitle>Wachtwoord wijzigen</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChangePassword />
                </CardContent>
            </Card>
        </div>
    );
}
