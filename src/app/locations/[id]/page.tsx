import type { Location } from "@/app/type";
import Link from "next/link";
import Reviews from "@/app/components/Reviews";
import Likes from "@/app/components/Likes";
import Checkins from "@/app/components/Checkins";

interface PageParams {
    id: string;
}
const LocationDetailPage = async ({
    params,
}: {
    params: Promise<PageParams>;
}) => {
    const { id } = await params;
    const respLocations = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/locations/${id}/full`
    );
    const location: Location = await respLocations.json();
    console.log(location);

    return (
        <div className="max-w-3xl mx-auto p-4">
            <Link
                href="/locations"
                className="text-blue-600 hover:underline mb-4 block"
            >
                ← Terug naar kaart
            </Link>
            <h1 className="text-2xl font-bold mb-2">{location.name}</h1>
            <img
                src={location.photo}
                alt={location.name}
                className="rounded w-full mb-4"
            />
            <p className="text-gray-700">{location.description}</p>
            <p className="text-sm text-gray-500 mt-2">
                straat: {location.street}
                {location.number}
                <br />
                postcode: {location.postal_code}
                <br />
                plaats: {location.city}
                <br />
                provincie: {location.province}
                <br />
            </p>
            <Reviews reviews={location.reviews ?? []} />
            <Likes likes={location.likes_count ?? 0} />
            <Checkins checkins={location.checkins_count ?? 0} />
        </div>
    );
};

export default LocationDetailPage;
