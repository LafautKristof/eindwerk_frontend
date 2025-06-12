// app/dashboard/page.tsx
"use client";

import { redirect } from "next/navigation";
export const dynamic = "force-dynamic";
import DashboardClient from "../components/DashboardClient";
import { useUser } from "../context/UserContext";

export default function DashboardPage() {
    const { user, loading } = useUser();
    if (!loading && !user) redirect("/login");
    if (loading) return <div>Loading...</div>;
    if (user)
        return (
            <>
                <DashboardClient user={user} />
            </>
        );
    return <div></div>;
}
