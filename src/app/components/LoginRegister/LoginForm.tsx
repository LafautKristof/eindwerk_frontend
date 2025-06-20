// app/components/LoginForm.tsx
"use client";

import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Input } from "@/app/components/ui/input";
import { Card, CardContent } from "@/app/components/ui/card";
import { useUser } from "@/app/context/UserContext";
import { loginUser } from "@/app/actions/loginUser";

import { useRouter } from "next/navigation";
import { useState } from "react";
import LoaderComponent from "../LoaderComponent";

const LoginForm = () => {
    const { setUser } = useUser();
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const fd = new FormData(e.currentTarget);
        const result = await loginUser(null, fd);

        if (result.type === "success") {
            const userRes = await fetch("/api/authenticate", {
                credentials: "include",
            });
            if (userRes.ok) {
                const userData = await userRes.json();
                setUser(userData);
                router.push("/dashboard");
            } else {
                setError("Login gelukt, maar user ophalen faalde.");
            }
        } else {
            setError(result.message);
        }

        setLoading(false);
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-gray-900">
            <Card className="w-full max-w-md p-6 shadow-lg rounded-2xl border border-pink-500 dark:border-blue-400">
                {" "}
                <CardContent className="space-y-6">
                    <h2 className="text-2xl text-center font-bold">Login</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <Label
                                className="block mb-1 text-lg font-medium text-gray-700 dark:text-white"
                                htmlFor="login-email"
                            >
                                E-mail
                            </Label>
                            <Input
                                id="login-email"
                                name="email"
                                type="email"
                                required
                                className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
                            />
                        </div>
                        <div>
                            <Label
                                className="block  mb-1 text-lg text-gray-700  dark:text-white"
                                htmlFor="login-password"
                            >
                                Wachtwoord
                            </Label>
                            <Input
                                id="login-password"
                                name="password"
                                type="password"
                                required
                                className="w-full border px-4 py-2 rounded text-base bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700"
                            />
                        </div>
                        {error && <p className="text-red-600">{error}</p>}
                        {loading ? (
                            <div className="flex justify-center mt-4">
                                <svg
                                    width="40"
                                    height="40"
                                    viewBox="0 0 15 15"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="animate-spin text-white"
                                >
                                    <path
                                        d="M1.90321 7.29677C1.90321 10.341 4.11041 12.4147 6.58893 12.8439C6.87255 12.893 7.06266 13.1627 7.01355 13.4464C6.96444 13.73 6.69471 13.9201 6.41109 13.871C3.49942 13.3668 0.86084 10.9127 0.86084 7.29677C0.860839 5.76009 1.55996 4.55245 2.37639 3.63377C2.96124 2.97568 3.63034 2.44135 4.16846 2.03202L2.53205 2.03202C2.25591 2.03202 2.03205 1.80816 2.03205 1.53202C2.03205 1.25588 2.25591 1.03202 2.53205 1.03202L5.53205 1.03202C5.80819 1.03202 6.03205 1.25588 6.03205 1.53202L6.03205 4.53202C6.03205 4.80816 5.80819 5.03202 5.53205 5.03202C5.25591 5.03202 5.03205 4.80816 5.03205 4.53202L5.03205 2.68645L5.03054 2.68759L5.03045 2.68766L5.03044 2.68767L5.03043 2.68767C4.45896 3.11868 3.76059 3.64538 3.15554 4.3262C2.44102 5.13021 1.90321 6.10154 1.90321 7.29677ZM13.0109 7.70321C13.0109 4.69115 10.8505 2.6296 8.40384 2.17029C8.12093 2.11718 7.93465 1.84479 7.98776 1.56188C8.04087 1.27898 8.31326 1.0927 8.59616 1.14581C11.4704 1.68541 14.0532 4.12605 14.0532 7.70321C14.0532 9.23988 13.3541 10.4475 12.5377 11.3662C11.9528 12.0243 11.2837 12.5586 10.7456 12.968L12.3821 12.968C12.6582 12.968 12.8821 13.1918 12.8821 13.468C12.8821 13.7441 12.6582 13.968 12.3821 13.968L9.38205 13.968C9.10591 13.968 8.88205 13.7441 8.88205 13.468L8.88205 10.468C8.88205 10.1918 9.10591 9.96796 9.38205 9.96796C9.65819 9.96796 9.88205 10.1918 9.88205 10.468L9.88205 12.3135L9.88362 12.3123C10.4551 11.8813 11.1535 11.3546 11.7585 10.6738C12.4731 9.86976 13.0109 8.89844 13.0109 7.70321Z"
                                        fill="currentColor"
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                        ) : (
                            <Button
                                type="submit"
                                disabled={loading}
                                className="mt-4 text-lg bg-blue-600 text-white hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900 w-full"
                            >
                                Inloggen
                            </Button>
                        )}
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default LoginForm;
