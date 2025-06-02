// app/dashboard/page.tsx
"use client";
export const dynamic = "force-dynamic";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { User } from "../type";
import DashboardClient from "../components/DashboardClient";
import { useUser } from "../context/UserContext";

export default function DashboardPage() {
    const { user, loading } = useUser();

    if (loading) return <div>Loading...</div>;
    if (user) return <DashboardClient user={user} />;
    return <div></div>;
}
