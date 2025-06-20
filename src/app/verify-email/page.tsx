"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import VerifyEmailClient from "@/app/components/LoginRegister/VerifyEmailClient";
export default function VerifyEmailPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center text-gray-600">
                    Bezig met laden...
                </div>
            }
        >
            <VerifyEmailClient />
        </Suspense>
    );
}
