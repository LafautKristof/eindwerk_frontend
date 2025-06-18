"use client";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Input } from "@/app/components/ui/input";

import { loginUser } from "@/app/actions/loginUser";
import { useFormStatus } from "react-dom";
import { Card, CardContent } from "@/app/components/ui/card";
const LoginForm = () => {
    const { pending } = useFormStatus();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
            <Card className="max-w-xl mx-auto p-4 pb-6">
                <CardContent className="space-y-2">
                    <h2 className="text-xl font-bold">Login</h2>
                    <form action={loginUser} className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="login-email">E-mail</Label>
                            <Input
                                id="login-email"
                                type="email"
                                name="email"
                                required
                            />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="login-password">Wachtwoord</Label>
                            <Input
                                id="login-password"
                                name="password"
                                type="password"
                                required
                            />
                        </div>
                        <Button className="w-full">
                            {pending ? "Even wachten…" : "Login"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};
export default LoginForm;
