// app/locations/page.tsx
import LocationClient from "../components/LocationClient";
import type { Category, Location } from "../type";
import { Metadata } from "next";
export const dynamic = "force-dynamic";
// of: export const revalidate = 60;

export const metadata: Metadata = {
    title: "Alle locaties",
    description: "Bekijk alle locaties met filters en kaartweergave",
};

function ErrorMessage({ status }: { status: number }) {
    return (
        <main className="p-8 text-red-600">
            <h1 className="text-xl font-semibold mb-2">Oeps…</h1>
            <p>
                Er ging iets mis bij het ophalen van de data (status {status}).
            </p>
        </main>
    );
}

export default async function LocationsPage() {
    console.log("Fetching locations and categories...");
    console.log(
        `Fetching locations from: ${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/allLocations`
    );
    const respLocations = await fetch(
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/allLocations`,
        { next: { tags: ["locations"] } }
    );

    const locations: Location[] = await respLocations.json();
    console.log(locations);

    const respCategories = await fetch(
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/allCategories`,
        { next: { tags: ["categories"] } }
    );
    const categories: Category[] = await respCategories.json();
    // const [resLocations, resCategories] = await Promise.all([
    //     fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allLocations`, {
    //         cache: "no-store",
    //     }),
    //     fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allCategories`, {
    //         cache: "force-cache",
    //     }),
    // ]);

    // if (!resLocations.ok || !resCategories.ok) {
    //     const status = !resLocations.ok
    //         ? resLocations.status
    //         : resCategories.status;
    //     return <ErrorMessage status={status} />;
    // }

    // const locations: Location[] = await resLocations.json();
    // const categories: Category[] = await resCategories.json();

    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold mb-6">Locaties</h1>
            <LocationClient
                initialLocations={locations}
                categories={categories}
            />
        </main>
    );
}
