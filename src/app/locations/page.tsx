// app/locations/page.tsx
import LocationClient from "../components/LocationClient";
import type { Category, Location } from "../type";
import { Metadata } from "next";
import { headers } from "next/headers";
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
    const host = (await headers()).get("host")!; // "localhost:3000" of "your-app.vercel.app"
    const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
    const baseUrl = `${protocol}://${host}`;
    const respLocations = await fetch(
        new URL(`/api/allLocations`, baseUrl).toString(),
        {
            next: { tags: ["locations"] },
        }
    );

    const locations: Location[] = await respLocations.json();
    console.log(locations);

    const respCategories = await fetch(
        new URL("/api/allCategories", baseUrl).toString(),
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
