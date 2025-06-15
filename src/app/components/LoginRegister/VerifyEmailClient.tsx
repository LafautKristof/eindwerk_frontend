"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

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
        <div className="max-w-md mx-auto p-6 text-center">
            {status === "idle" && (
                <>
                    <h1 className="text-2xl font-bold mb-4">Check je e-mail</h1>
                    <p>
                        We hebben je net een e-mail gestuurd om je adres te
                        verifiëren. Klik op de link in je inbox om door te gaan.
                    </p>
                    <p className="mt-4">
                        Niet ontvangen?{" "}
                        <button
                            className="underline text-blue-600"
                            onClick={() => router.push("/resend-verification")}
                        >
                            Stuur opnieuw
                        </button>
                    </p>
                </>
            )}

            {status === "loading" && <p>Bezig met verifiëren…</p>}

            {status === "success" && (
                <>
                    <h1 className="text-2xl font-bold mb-2">
                        E-mailadres bevestigd!
                    </h1>
                    <p>Je wordt zo doorgestuurd naar de inlogpagina…</p>
                </>
            )}

            {status === "error" && (
                <>
                    <h1 className="text-2xl font-bold mb-2">
                        Verificatie mislukt
                    </h1>
                    <p>
                        De link is ongeldig of verlopen. Controleer je e-mail of
                        vraag een nieuwe link aan.
                    </p>
                    <button
                        className="mt-4 underline text-blue-600"
                        onClick={() => router.push("/resend-verification")}
                    >
                        Verstuur verificatiemail opnieuw
                    </button>
                </>
            )}
        </div>
    );
};
export default VerifyEmailClient;
