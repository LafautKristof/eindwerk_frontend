// src/app/profile/[id]/page.tsx

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import ProfileClient from "@/app/components/Profile/ProfileClient";

export const dynamic = "force-dynamic";
export const metadata = {
    title: "Profiel",
    description: "Bekijk het profiel van een gebruiker",
};

interface ErrorMessageProps {
    status: number;
}

function ErrorMessage({ status }: ErrorMessageProps) {
    return (
        <main className="min-h-screen flex items-center justify-center bg-red-50">
            <div className="bg-white p-8 rounded-lg shadow-md text-red-700">
                <h1 className="text-2xl font-semibold mb-4">Oeps…</h1>
                <p className="mb-6">Fout {status} bij laden profiel.</p>
                <Link href="/ranking" className="text-blue-600 hover:underline">
                    ← Terug naar ranking
                </Link>
            </div>
        </main>
    );
}

export default async function ProfilePage(props: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ tab?: string; page?: string }>;
}) {
    const searchParams = await props.searchParams;
    const params = await props.params;
    const allowedTabs = ["stats", "checkins", "friends", "reviews"];

    const targetId = params.id;
    const activeTab = allowedTabs.includes(searchParams.tab || "")
        ? searchParams.tab!
        : "stats";
    const page = searchParams.page ?? "1";
    const token = (await cookies()).get("auth_token")?.value;
    if (!token) redirect("/login");

    return (
        <ProfileClient activeTab={activeTab} page={page} targetId={targetId} />
    );
}
