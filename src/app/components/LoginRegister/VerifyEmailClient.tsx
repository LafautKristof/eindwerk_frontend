"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Input } from "@/app/components/ui/input";
const VerifyEmailClient = () => {
    const params = useSearchParams();
    const router = useRouter();
    const token = params.get("token");

    const [status, setStatus] = useState<
        "idle" | "loading" | "success" | "error"
    >(token ? "loading" : "idle");

    useEffect(() => {
        if (!token) return setStatus("idle");
        setStatus("loading");

        fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/verify-email?token=${token}`
        )
            .then((res) => (res.ok ? setStatus("success") : setStatus("error")))
            .catch(() => setStatus("error"))
            .finally(() => {
                if (status === "success") {
                    setTimeout(() => router.push("/authenticatepage"), 2000);
                }
            });
    }, [token, router]);
    useEffect(() => {
        if (status === "success") {
            const timeout = setTimeout(() => {
                router.push("/login");
            }, 3000); // 3 seconden wachten

            return () => clearTimeout(timeout); // clean-up
        }
    }, [status, router]);
    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-gray-900">
            <Card className="w-full max-w-md p-6 shadow-lg rounded-2xl border border-pink-500 dark:border-blue-400">
                <CardContent className="text-center space-y-4">
                    {status === "idle" && (
                        <>
                            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                                Check je e-mail
                            </h1>
                            <p className="text-gray-600 dark:text-gray-300">
                                We hebben je net een e-mail gestuurd om je adres
                                te verifiëren. Klik op de link in je inbox om
                                door te gaan.
                            </p>
                            <p className="text-gray-600 dark:text-gray-300">
                                Niet ontvangen?{" "}
                                <Button
                                    variant="link"
                                    className="text-blue-600 dark:text-blue-400"
                                    onClick={() =>
                                        router.push("/resend-verification")
                                    }
                                >
                                    Stuur opnieuw
                                </Button>
                            </p>
                        </>
                    )}

                    {status === "loading" && (
                        <p className="text-gray-600 dark:text-gray-300">
                            Bezig met verifiëren…
                        </p>
                    )}

                    {status === "success" && (
                        <>
                            <h1 className="text-2xl font-bold text-green-600">
                                ✅ E-mailadres bevestigd!
                            </h1>
                            <p className="text-gray-600 dark:text-gray-300">
                                Je wordt zo doorgestuurd naar de inlogpagina…
                            </p>
                        </>
                    )}

                    {status === "error" && (
                        <>
                            <h1 className="text-2xl font-bold text-red-600">
                                ❌ Verificatie mislukt
                            </h1>
                            <p className="text-gray-600 dark:text-gray-300">
                                De link is ongeldig of verlopen. Controleer je
                                e-mail of vraag een nieuwe link aan.
                            </p>
                            <Button
                                variant="link"
                                className="text-blue-600 dark:text-blue-400"
                                onClick={() =>
                                    router.push("/resend-verification")
                                }
                            >
                                Verstuur verificatiemail opnieuw
                            </Button>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};
export default VerifyEmailClient;
