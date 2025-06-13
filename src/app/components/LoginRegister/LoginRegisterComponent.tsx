// app/profile/page.tsx
"use client";
import React, { FormEvent, ChangeEvent, useState } from "react";
import {
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent,
} from "@/app/components/ui/tabs";
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/app/components/ui/card";

import RegisterForm from "@/app/components/LoginRegister/RegisterForm";
import LoginForm from "@/app/components/LoginRegister/LoginForm";

export default function AuthCardPage() {
    const [avatarFile, setAvatarFile] = useState<File | null>(null);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-center">Account</CardTitle>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="login" className="space-y-4">
                        <TabsList>
                            <TabsTrigger value="login">Inloggen</TabsTrigger>
                            <TabsTrigger value="register">
                                Registreren
                            </TabsTrigger>
                        </TabsList>

                        {/* Content for Login */}
                        <TabsContent value="login">
                            <LoginForm />
                        </TabsContent>

                        {/* Content for Register */}
                        <TabsContent value="register">
                            <RegisterForm />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
