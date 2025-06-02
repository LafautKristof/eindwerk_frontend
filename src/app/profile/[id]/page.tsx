// src/app/profile/[id]/page.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import type { User } from "../../type";

// Optioneel: Next-metadata
export const dynamic = "force-dynamic";

export const metadata = {
    title: "Profiel",
    description: "Bekijk het profiel van een gebruiker",
};

// Fallback UI voor fetch-errors
function ErrorMessage({ status }: { status: number }) {
    return (
        <main className="p-8 text-red-600">
            <h1 className="text-xl font-semibold mb-2">Oeps…</h1>
            <p>
                Er ging iets mis bij het ophalen van het profiel (status{" "}
                {status}).
            </p>
            <Link href="/ranking" className="text-blue-600 hover:underline">
                ← Terug naar ranking
            </Link>
        </main>
    );
}

// Definieer hier wél de Props die jouw server-component echt ontvangt
type Props = {
    params: Promise<{ id: string }>;
};

export default async function ProfilePage(props: Props) {
    // console.log("props in profile", (await props.params).id);
    const id = (await props.params).id;
    // 1) Haal JWT-token uit de cookies (server-side)
    const cookiesList = await cookies();
    const token = cookiesList.get("auth_token")?.value;
    // console.log("token in profile", token);
    if (!token) {
        // Niet ingelogd? Redirect naar login vóór render
        redirect("/login");
    }

    // 2) Fetch profiel (altijd vers)
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/${id}`,
        {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
        }
    );
    // console.log("res in profile", res);
    if (!res.ok) {
        // Fout? Toon overzichtelijke message
        return <ErrorMessage status={res.status} />;
    }

    const profile: User = await res.json();

    // 3) Render volledig server-side
    return (
        <main className="max-w-3xl mx-auto p-8 space-y-6">
            <Link href="/ranking" className="text-blue-600 hover:underline">
                ← Terug naar ranking
            </Link>
            <h1 className="text-2xl font-bold">{profile.name}</h1>
            {profile.path_image_profile && (
                <img
                    src={profile.path_image_profile}
                    alt={profile.name}
                    className="w-24 h-24 rounded-full mx-auto border"
                />
            )}
            <ul className="space-y-2 text-gray-700">
                <li>
                    <strong>Punten:</strong> {profile.points}
                </li>
                <li>
                    <strong>Reviews:</strong> {profile.reviews_count}
                </li>
                <li>
                    <strong>Likes:</strong> {profile.likes_count}
                </li>
                <li>
                    <strong>Check-ins:</strong> {profile.checkins_count}
                </li>
            </ul>
        </main>
    );
}
