export const dynamic = "force-dynamic";
import Link from "next/link";
import type { Location } from "../type";
import LocationDetailButton from "../components/Location/LocationDetailButton";
import PaginationButtons from "../components/Dashboard/PaginationButton";
type PagedResponse = {
    data: Location[];
    total: number;
    page: number;
    per_page: number;
};

interface PageProps {
    searchParams: Promise<{ page?: string; limit?: string }>;
}
export default async function LocationsGridPage(props: PageProps) {
    const { page, limit } = await props.searchParams;
    const pageNum = Number(page) || 1;
    const perPage = Number(limit) || 10;

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_FRONTEND_URL}/api/allLocations?limit=${perPage}&page=${pageNum}`,
        {
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("Kon locaties niet pagineren");
    }
    const pagedResult: PagedResponse = await res.json();
    console.log("Paged Result:", pagedResult);
    return (
        <div className="bg-background min-h-screen ">
            <div className="mx-auto px-4 py-8 max-w-screen-lg">
                <h1 className="text-4xl text-center font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text drop-shadow-md mb-4">
                    Locaties
                </h1>
                <PaginationButtons
                    currentPage={pagedResult.page}
                    lastPage={Math.ceil(
                        pagedResult.total / pagedResult.per_page
                    )}
                    tab="locations"
                    sub="grid"
                />

                <div
                    className="grid grid-cols-2 gap-4
                        sm:grid-cols-3 sm:gap-6
                        md:grid-cols-4 md:gap-8"
                >
                    {pagedResult.data.map((loc) => (
                        <LocationDetailButton key={loc.id} location={loc} />
                    ))}
                </div>
                <PaginationButtons
                    currentPage={pagedResult.page}
                    lastPage={Math.ceil(
                        pagedResult.total / pagedResult.per_page
                    )}
                    tab="locations"
                    sub="grid"
                />
            </div>
        </div>
    );
}
