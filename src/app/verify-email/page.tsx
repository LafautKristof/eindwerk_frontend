"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import VerifyEmailClient from "@/app/components/LoginRegister/VerifyEmailClient";
export default function VerifyEmailPage() {
    return (
        <Suspense fallback={<div>Laden...</div>}>
            <VerifyEmailClient />
        </Suspense>
    );
}
