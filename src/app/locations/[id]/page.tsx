// app/locations/[id]/page.tsx
import type { Metadata } from "next";
import type { Location } from "../../type";
import Link from "next/link";
import Reviews from "../../components/Reviews";
import Likes from "../../components/Likes";
import Checkins from "../../components/Checkins";

export const dynamic = "force-dynamic";

interface PageParams {
    id: string;
}

export async function generateMetadata({
    params: paramsPromise,
}: {
    params: Promise<PageParams>;
}): Promise<Metadata> {
    // 1) Wacht op params
    const { id } = await paramsPromise;

    // 2) Fetch data
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/locations/${id}/full`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        return {
            title: "Locatie niet gevonden",
            description: "Er is iets misgegaan bij het laden van deze locatie.",
        };
    }

    const loc: Location = await res.json();
    const description = loc.description?.slice(0, 155) ?? "";

    return {
        title: loc.name,
        description,
        openGraph: {
            title: loc.name,
            description,
            images: loc.photo ? [{ url: loc.photo, alt: loc.name }] : [],
        },
    };
}

export default async function LocationDetailPage({
    params: paramsPromise,
}: {
    params: Promise<PageParams>;
}) {
    // 1) Wacht op params
    const { id } = await paramsPromise;

    // 2) Haal locatie­data op
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/locations/${id}/full`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        const status = res.status;
        return (
            <main className="p-8 text-red-600">
                <h1 className="text-xl font-semibold mb-2">Oeps…</h1>
                <p>Kon locatie niet laden (status {status}).</p>
                <Link
                    href="/locations"
                    className="text-blue-600 hover:underline mt-4 block"
                >
                    ← Terug naar overzicht
                </Link>
            </main>
        );
    }

    const location: Location = await res.json();

    return (
        <article className="max-w-3xl mx-auto p-4 space-y-4">
            <Link
                href="/locations"
                className="text-blue-600 hover:underline block"
            >
                ← Terug naar kaart
            </Link>

            <h1 className="text-2xl font-bold">{location.name}</h1>

            {location.photo && (
                <img
                    src={location.photo}
                    alt={location.name}
                    className="w-full rounded"
                />
            )}

            <p className="text-gray-700">{location.description}</p>

            <div className="text-sm text-gray-500 space-y-1">
                <div>
                    <strong>Straat:</strong> {location.street} {location.number}
                </div>
                <div>
                    <strong>Postcode:</strong> {location.postal_code}
                </div>
                <div>
                    <strong>Plaats:</strong> {location.city}
                </div>
                <div>
                    <strong>Provincie:</strong> {location.province}
                </div>
            </div>

            <Reviews reviews={location.reviews ?? []} />
            <Likes likes={location.likes_count ?? 0} />
            <Checkins checkins={location.checkins_count ?? 0} />
        </article>
    );
}
