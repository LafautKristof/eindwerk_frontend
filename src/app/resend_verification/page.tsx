"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";

type Status = "idle" | "sending" | "sent" | "error";

export default function ResendVerificationPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [errorMessage, setError] = useState<string | null>(null);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setStatus("sending");
        setError(null);

        try {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/resend-verification`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email }),
                }
            );

            if (res.ok) {
                setStatus("sent");
                setTimeout(() => router.push("/verify-email"), 2000);
            } else {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Verzenden mislukt");
                setStatus("error");
            }
        } catch {
            setError("Verzenden mislukt");
            setStatus("error");
        }
    }

    return (
        <div className="max-w-md mx-auto p-6 space-y-4 text-center">
            <h1 className="text-xl font-bold">
                Verificatielink opnieuw versturen
            </h1>

            {status === "idle" || status === "sending" ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1">
                        <Label htmlFor="email">E-mailadres</Label>
                        <Input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <Button
                        type="submit"
                        disabled={!email || status === "sending"}
                    >
                        {status === "sending" ? "Bezig…" : "Verstuur e-mail"}
                    </Button>
                    {errorMessage && (
                        <p className="text-red-600">{errorMessage}</p>
                    )}
                </form>
            ) : status === "sent" ? (
                <p className="text-green-600">
                    We hebben de verificatielink opnieuw naar je gestuurd!
                </p>
            ) : (
                <p className="text-red-600">
                    Er ging iets mis. Probeer het nogmaals.
                </p>
            )}
        </div>
    );
}
