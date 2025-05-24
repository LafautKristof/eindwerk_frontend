import LocationClient from "@/app/components/LocationClient";
import { Category, Location } from "@/app/type";
const Locations = async () => {
    const resLocations = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allLocations`
    );
    const resCategories = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allCategories`
    );

    if (!resLocations.ok || !resCategories.ok) {
        const status = !resLocations.ok
            ? resCategories.status
            : resCategories.status;
        return <p> kon data niet ophalen (status: {status}) </p>;
    }

    const locations: Location[] = await resLocations.json();
    const categories: Category[] = await resCategories.json();
    console.log(Locations, categories);
    return (
        <LocationClient initialLocations={locations} categories={categories} />
    );
};
export default Locations;
