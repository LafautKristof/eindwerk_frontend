// app/profile/[id]/page.tsx
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { User } from "@/app/type";
import Link from "next/link";

interface PageParams {
    id: string;
}

// Optioneel: dynamisch metadata genereren voor SEO / social sharing
export async function generateMetadata({
    params,
}: {
    params: PageParams;
}): Promise<Metadata> {
    const title = `Profiel van gebruiker ${params.id}`;
    return { title, description: title };
}

export const dynamic = "force-dynamic"; // of revalidate: 300 voor korte ISR

export default async function ProfilePage({ params }: { params: PageParams }) {
    // 1) Haal je JWT uit de HttpOnly-cookie
    const cookieStore = cookies();
    const token = cookieStore.get("jwt_token")?.value;
    if (!token) {
        // Niet ingelogd? Server-side redirect
        redirect("/login");
    }

    // 2) Fetch gebruiker op de server
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/${params.id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
        }
    );

    if (!res.ok) {
        // Foutmelding server-side
        return (
            <main className="p-8 text-red-600">
                <h1 className="text-xl font-semibold mb-2">
                    Gebruiker niet gevonden (status {res.status})
                </h1>
                <Link href="/ranking" className="text-blue-600 hover:underline">
                    ← Terug naar ranking
                </Link>
            </main>
        );
    }

    const user: User = await res.json();

    // 3) Volledig server-side gerenderd profiel
    return (
        <main className="max-w-3xl mx-auto p-8 space-y-6">
            <Link href="/ranking" className="text-blue-600 hover:underline">
                ← Terug naar ranking
            </Link>
            <h1 className="text-2xl font-bold">{user.name}</h1>
            {user.path_image_profile && (
                <img
                    src={user.path_image_profile}
                    alt={user.name}
                    className="w-24 h-24 rounded-full mx-auto border"
                />
            )}
            <ul className="space-y-2 text-gray-700">
                <li>
                    <strong>Punten:</strong> {user.points}
                </li>
                <li>
                    <strong>Reviews:</strong> {user.reviews_count}
                </li>
                <li>
                    <strong>Likes:</strong> {user.likes_count}
                </li>
                <li>
                    <strong>Check-ins:</strong> {user.checkins_count}
                </li>
            </ul>
        </main>
    );
}
