// app/locations/page.tsx
import LocationClient from "../components/Location/LocationClient";
import type { Category, Location } from "../type";
import { Metadata } from "next";
import { headers, cookies } from "next/headers";
export const dynamic = "force-dynamic";
import { redirect } from "next/navigation";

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
    const token = (await cookies()).get("auth_token")?.value;

    if (!token) {
        return redirect("/login");
    }
    const respLocations = await fetch(
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/allLocations`,
        {
            cache: "no-store",
        }
    );

    const locations: Location[] = await respLocations.json();

    const respCategories = await fetch(
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/allCategories`,
        {
            cache: "no-store",
        }
    );
    const categories: Category[] = await respCategories.json();
    //  console.log("locations", locations);
    return (
        <div className="fixed inset-0 overflow-hidden">
            <LocationClient
                initialLocations={locations}
                categories={categories}
            />
        </div>
    );
}
