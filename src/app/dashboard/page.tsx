// app/dashboard/page.tsx
"use client";

import { redirect } from "next/navigation";
export const dynamic = "force-dynamic";
import DashboardClient from "../components/DashboardClient";
import LoaderComponent from "../components/LoaderComponent";
import { useUser } from "../context/UserContext";

import { useRouter } from "next/navigation";
import LoginRegisterComponent from "../components/LoginRegister/LoginRegisterComponent";

export default function DashboardPage() {
    const { user, loading } = useUser();

    if (loading) return <LoaderComponent />;
    if (user)
        return (
            <>
                <DashboardClient user={user} />
            </>
        );

    return <LoginRegisterComponent />;
}
